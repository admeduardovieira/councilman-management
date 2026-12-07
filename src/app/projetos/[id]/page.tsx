"use client";

import { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { obterProjeto } from "@/lib/projetos";
import { Button } from "@/components/ui";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui";
import { Badge } from "@/components/ui";
import { Loading } from "@/components/Loading";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";

const STATUS_LABEL: Record<string, { label: string; variant: "default" | "secondary" | "success" | "warning" | "destructive" | "outline" }> = {
  rascunho: { label: "Rascunho", variant: "outline" },
  apresentado: { label: "Apresentado", variant: "default" },
  em_tramitacao: { label: "Em tramitação", variant: "warning" },
  aprovado: { label: "Aprovado", variant: "success" },
  arquivado: { label: "Arquivado", variant: "destructive" },
};

export default function ProjetoDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = params.id ?? "";
  const [projeto, setProjeto] = useState<any>(null);
  const [fonte, setFonte] = useState<any>(null);
  const [modoReal, setModoReal] = useState(false);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const mountedRef = useRef(false);
  const carregarRef = useRef<(() => Promise<void>) | null>(null);

  useEffect(() => {
    mountedRef.current = true;

    async function carregar() {
      setCarregando(true);
      setErro(null);
      try {
        const detalhe = await obterProjeto(id);
        if (!mountedRef.current) return;
        if (!detalhe) {
          setErro("Projeto não encontrado");
          setCarregando(false);
          return;
        }
        setProjeto(detalhe.item);
        setFonte(detalhe.fonte);
        setModoReal(detalhe.modoReal ?? false);
      } catch (e) {
        if (!mountedRef.current) return;
        setErro(e instanceof Error ? e.message : "Falha ao carregar projeto");
      } finally {
        if (mountedRef.current) setCarregando(false);
      }
    }

    void carregar();
    return () => {
      mountedRef.current = false;
    };
  }, [id]);

  if (carregando) return <Loading />;
  if (erro) return <ErrorState mensagem={erro} onTentarNovamente={() => void carregarRef.current?.()} />;
  if (!projeto) return <EmptyState titulo="Projeto não encontrado" descricao="Verifique o endereço e tente novamente." />;

  const status = STATUS_LABEL[projeto.status] ?? STATUS_LABEL.rascunho;

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div>
          <nav className="flex items-center gap-1 text-sm text-muted-foreground mb-4">
            <Link href="/projetos" className="hover:text-primary transition-colors">Projetos</Link>
            <span className="mx-1 text-muted-foreground">/</span>
            <span className="text-foreground">{projeto.numero}</span>
          </nav>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {projeto.tipo}
          </h1>
          <p className="mt-2 text-lg text-muted-foreground max-w-2xl">{projeto.ementa}</p>
        </div>
        <div className="mt-6 lg:mt-0 flex flex-col lg:flex-row items-start lg:items-center gap-3">
          <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
            status.variant === "success" ? "border-success text-success-foreground bg-success/10" :
            status.variant === "warning" ? "border-warning text-warning-foreground bg-warning/10" :
            status.variant === "destructive" ? "border-destructive text-destructive-foreground bg-destructive/10" :
            "border-input text-muted-foreground bg-muted"
          }`}>
            {status.label}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-6">
          <Card className="border border-border">
            <CardHeader>
              <CardTitle>Ementa</CardTitle>
              <CardDescription>Resumo do conteúdo do projeto legislativo.</CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-foreground leading-relaxed">{projeto.ementa}</p>
            </CardContent>
          </Card>

          <Card className="border border-border">
            <CardHeader>
              <CardTitle>Justificativa</CardTitle>
              <CardDescription>Por que este projeto é necessário e de onde ele origina.</CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-foreground leading-relaxed">{projeto.justificativa}</p>
            </CardContent>
          </Card>

          <Card className="border border-border">
            <CardHeader>
              <CardTitle>Demandas de origem</CardTitle>
              <CardDescription>Reclamações da população que deram origem a este projeto.</CardDescription>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              {projeto.demandasOriginais && projeto.demandasOriginais.length > 0 ? (
                projeto.demandasOriginais.map((demandaId: string) => (
                  <div key={demandaId} className="flex items-center gap-3 p-3 rounded-lg border border-input bg-background">
                    <span className="text-primary">DEM</span>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">Demanda {demandaId}</p>
                      <p className="text-xs text-muted-foreground">Vinculada a este projeto</p>
                    </div>
                    <Link
                      href={`/demandas/${demandaId}`}
                      className="text-xs font-semibold text-primary hover:underline"
                    >
                      Ver demanda →
                    </Link>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">Nenhuma demanda vinculada.</p>
              )}
            </CardContent>
          </Card>

          <Card className="border border-border">
            <CardHeader>
              <CardTitle>Rastreabilidade da fonte</CardTitle>
              <CardDescription>Origem documental com hash de integridade.</CardDescription>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase">Fonte</p>
                  <p className="text-foreground">{fonte?.identificadorOrigem ?? "—"}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase">Tipo</p>
                  <p className="text-foreground capitalize">{fonte?.tipo ?? "—"}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase">Coletado em</p>
                  <p className="text-foreground">{fonte?.dataColetaUtc ?? "—"} (UTC)</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase">Hash SHA-256</p>
                  <p className="text-foreground font-mono text-xs break-all">{fonte?.hashIntegridade ?? "—"}</p>
                </div>
              </div>
              {!modoReal && (
                <p className="mt-2 text-xs text-warning-foreground font-medium">
                  Dados de demonstração apenas para testar a interface.
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <Card className="border border-border">
            <CardHeader>
              <CardTitle>Resumo do projeto</CardTitle>
              <CardDescription>Informações principais da proposta legislativa.</CardDescription>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <p className="text-xs font-semibold text-muted-foreground uppercase">Número</p>
                  <p className="text-foreground font-mono">{projeto.numero}</p>
                </div>
                <div className="flex flex-col gap-1">
                  <p className="text-xs font-semibold text-muted-foreground uppercase">Tipo</p>
                  <p className="text-foreground">{projeto.tipo}</p>
                </div>
                <div className="flex flex-col gap-1">
                  <p className="text-xs font-semibold text-muted-foreground uppercase">Status</p>
                  <p className="text-foreground font-medium">{status.label}</p>
                </div>
                <div className="flex flex-col gap-1">
                  <p className="text-xs font-semibold text-muted-foreground uppercase">Apresentado em</p>
                  <p className="text-foreground">{projeto.apresentadoEm ?? "—"}</p>
                </div>
                <div className="flex flex-col gap-1">
                  <p className="text-xs font-semibold text-muted-foreground uppercase">Último andamento</p>
                  <p className="text-foreground">{projeto.ultimoAndamento ?? "—"}</p>
                </div>
                <div className="flex flex-col gap-1">
                  <p className="text-xs font-semibold text-muted-foreground uppercase">Autor ID</p>
                  <p className="text-foreground font-mono text-xs">{projeto.autorId ?? "—"}</p>
                </div>
                <div className="flex flex-col gap-1">
                  <p className="text-xs font-semibold text-muted-foreground uppercase">Demandas de origem</p>
                  <p className="text-foreground">{projeto.demandasOriginais?.length ?? 0}</p>
                </div>
              </div>
              <div className="flex flex-col gap-1 pt-3">
                <p className="text-xs font-semibold text-muted-foreground uppercase">Criado em</p>
                <p className="text-foreground">{new Date(projeto.criadoEm).toLocaleDateString("pt-BR")}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border border-border">
            <CardHeader>
              <CardTitle>Vincular demanda</CardTitle>
              <CardDescription>Associe uma demanda aberta a este projeto.</CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-xs text-muted-foreground mb-3">
                Use a página de demandas para converter uma demanda em projeto e vinculá-la aqui.
              </p>
              <Link
                href="/demandas"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                Ir para demandas →
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
