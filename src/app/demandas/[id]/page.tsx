"use client";

import { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { obterDemanda, adicionarApoio, converterDemandaEmProjeto } from "@/lib/demandas";
import { obterCategorias, PESSOAS_TESTE } from "@/data/mock";
import { Button } from "@/components/ui";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui";
import { Badge } from "@/components/ui";
import { Loading } from "@/components/Loading";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";

const STATUS_LABEL: Record<string, { label: string; variant: "default" | "secondary" | "success" | "warning" | "destructive" | "outline" }> = {
  aberta: { label: "Aberta", variant: "warning" },
  em_analise: { label: "Em análise", variant: "default" },
  convertida_em_projeto: { label: "Convertida em projeto", variant: "success" },
  arquivada: { label: "Arquivada", variant: "destructive" },
};

const PRIORIDADE_LABEL: Record<string, { label: string; variant: "default" | "secondary" | "success" | "warning" | "destructive" | "outline" }> = {
  baixa: { label: "Baixa", variant: "outline" },
  media: { label: "Média", variant: "warning" },
  alta: { label: "Alta", variant: "destructive" },
};

export default function DemandaDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = params.id ?? "";
  const [demanda, setDemanda] = useState<any>(null);
  const [fonte, setFonte] = useState<any>(null);
  const [modoReal, setModoReal] = useState(false);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [apoiando, setApoiando] = useState(false);
  const [categorias, setCategorias] = useState<{ id: string; nome: string }[]>([]);
  const mountedRef = useRef(false);
  const carregarRef = useRef<(() => Promise<void>) | null>(null);

  useEffect(() => {
    mountedRef.current = true;

    async function carregar() {
      setCarregando(true);
      setErro(null);
      try {
        const [detalhe, cats] = await Promise.all([obterDemanda(id), obterCategorias()]);
        if (!mountedRef.current) return;
        if (!detalhe) {
          setErro("Demanda não encontrada");
          setCarregando(false);
          return;
        }
        setDemanda(detalhe.item);
        setFonte(detalhe.fonte);
        setModoReal(detalhe.modoReal ?? false);
        setCategorias(cats.map((c) => ({ id: c.id, nome: c.nome })));
      } catch (e) {
        if (!mountedRef.current) return;
        setErro(e instanceof Error ? e.message : "Falha ao carregar demanda");
      } finally {
        if (mountedRef.current) setCarregando(false);
      }
    }

    void carregar();
    return () => {
      mountedRef.current = false;
    };
  }, [id]);

  const categoria =
    demanda && categorias.find((c) => c.id === demanda.categoriaId);

  async function handleApoiar() {
    if (apoiando) return;
    setApoiando(true);
    try {
      // Usa o primeiro cidadão de teste como apoio (simulação)
      const pessoaId = PESSOAS_TESTE[0]?.id;
      if (!pessoaId) return;
      const resultado = await adicionarApoio({ demandaId: id, pessoaId });
      if (!mountedRef.current) return;
      if (resultado) {
        setDemanda(resultado.demanda);
      }
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Falha ao adicionar apoio");
    } finally {
      setApoiando(false);
    }
  }

  async function handleConverter() {
    if (!demanda) return;
    const tipo = window.prompt("Tipo do projeto (ex.: Projeto de Lei)", "Projeto de Lei");
    if (!tipo) return;
    const ementa = window.prompt("Ementa do projeto", demanda.titulo);
    if (!ementa) return;
    const justificativa = window.prompt("Justificativa", `Originado da demanda ${demanda.numero}.`);
    if (!justificativa) return;
    const autorId = window.prompt("ID do vereador autor (ex.: ver-001)", "ver-001");
    if (!autorId) return;

    try {
      await converterDemandaEmProjeto({ demandaId: id, tipo, ementa, justificativa, autorId });
      router.refresh();
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Falha ao converter demanda em projeto");
    }
  }

  if (carregando) return <Loading />;
  if (erro) return <ErrorState mensagem={erro} onTentarNovamente={() => void carregarRef.current?.()} />;
  if (!demanda) return <EmptyState titulo="Demanda não encontrada" descricao="Verifique o endereço e tente novamente." />;

  const status = STATUS_LABEL[demanda.status] ?? STATUS_LABEL.aberta;
  const prioridade = PRIORIDADE_LABEL[demanda.prioridade] ?? PRIORIDADE_LABEL.media;
  const jaConvertido = demanda.status === "convertida_em_projeto";
  const temApoio = demanda.apoiadores.length > 0;

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div>
          <nav className="flex items-center gap-1 text-sm text-muted-foreground mb-4">
            <Link href="/demandas" className="hover:text-primary transition-colors">Demandas</Link>
            <span className="mx-1 text-muted-foreground">/</span>
            <span className="text-foreground">{demanda.numero}</span>
          </nav>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {demanda.titulo}
          </h1>
          <p className="mt-2 text-lg text-muted-foreground max-w-2xl">{demanda.descricao}</p>
        </div>
        <div className="mt-6 lg:mt-0 flex flex-col lg:flex-row items-start lg:items-center gap-3">
          <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${status.variant === "success" ? "border-success text-success-foreground bg-success/10" : status.variant === "warning" ? "border-warning text-warning-foreground bg-warning/10" : "border-input text-muted-foreground bg-muted"}`}>
            {status.label}
          </span>
          <Badge variant={prioridade.variant === "destructive" ? "destructive" : prioridade.variant === "warning" ? "warning" : "outline"}>
            {prioridade.label}
          </Badge>
          {jaConvertido && (
            <Link
              href={`/projetos/${demanda.projetoId}`}
              className="inline-flex items-center gap-2 rounded-md border border-input bg-background px-3 py-1.5 text-xs font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              Ver projeto gerado
            </Link>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-6">
          <Card className="border border-border">
            <CardHeader>
              <div className="flex items-start gap-3">
                <span
                  className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                    modoReal
                      ? "border-success text-success-foreground bg-success/10"
                      : "border-warning text-warning-foreground bg-warning/10"
                  }`}
                >
                  {modoReal ? "DADOS OFICIAIS" : "DADOS DE DEMONSTRAÇÃO"}
                </span>
              </div>
              <CardTitle>Rastreabilidade da fonte</CardTitle>
              <CardDescription>
                Cada demanda referencia uma fonte documental com hash de integridade para garantir
                a rastreabilidade da origem comunitária.
              </CardDescription>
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
                  <p className="text-xs font-semibold text-muted-foreground uppercase">Registros</p>
                  <p className="text-foreground">{fonte?.quantidadeRegistros ?? "—"}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase">Hash SHA-256</p>
                  <p className="text-foreground font-mono text-xs break-all">{fonte?.hashIntegridade ?? "—"}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase">URL</p>
                  <a href={fonte?.url ?? "#"} target="_blank" rel="noopener noreferrer" className="text-primary text-xs underline">
                    {fonte?.url ?? "—"}
                  </a>
                </div>
              </div>
              {!modoReal && (
                <p className="mt-2 text-xs text-warning-foreground font-medium">
                  Dados de demonstração apenas para testar a interface.
                </p>
              )}
            </CardContent>
          </Card>

          <Card className="border border-border">
            <CardHeader>
              <CardTitle>Localização e categoria</CardTitle>
              <CardDescription>Onde o problema se encontra e em qual área se enquadra.</CardDescription>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <p className="text-xs font-semibold text-muted-foreground uppercase">Localização</p>
                  <p className="text-foreground">{demanda.localizacao ?? "Não informada"}</p>
                </div>
                <div className="flex flex-col gap-1">
                  <p className="text-xs font-semibold text-muted-foreground uppercase">Categoria</p>
                  <p className={`text-foreground font-medium ${categoria?.cor ? `text-[${categoria.cor}]` : ""}`}>
                    {categoria?.nome ?? "—"}
                  </p>
                </div>
                <div className="flex flex-col gap-1">
                  <p className="text-xs font-semibold text-muted-foreground uppercase">Número</p>
                  <p className="text-foreground font-mono">{demanda.numero}</p>
                </div>
                <div className="flex flex-col gap-1">
                  <p className="text-xs font-semibold text-muted-foreground uppercase">Autor</p>
                  <p className="text-foreground">{demanda.autorNome ?? "—"}</p>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-xs font-semibold text-muted-foreground uppercase">Criada em</p>
                <p className="text-foreground">{new Date(demanda.criadoEm).toLocaleDateString("pt-BR")}</p>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-xs font-semibold text-muted-foreground uppercase">Atualizada em</p>
                <p className="text-foreground">{new Date(demanda.atualizadoEm).toLocaleDateString("pt-BR")}</p>
              </div>
            </CardContent>
          </Card>

          {temApoio && (
            <Card className="border border-border">
              <CardHeader>
                <CardTitle>Apoio da comunidade</CardTitle>
                <CardDescription>Cidadãos que apoiam esta demanda, reforçando sua legitimidade.</CardDescription>
              </CardHeader>
              <CardContent className="pt-4">
                <p className="text-sm font-semibold text-foreground mb-3">
                  {demanda.apoiadores.length} apoio{demanda.apoiadores.length !== 1 ? "s" : ""}
                </p>
                <div className="flex flex-wrap gap-2">
                  {demanda.apoiadores.map((pessoaId: string) => {
                    const pessoa = PESSOAS_TESTE.find((p) => p.id === pessoaId);
                    return (
                      <span
                        key={pessoaId}
                        className="inline-flex items-center rounded-full border border-input bg-background px-2.5 py-0.5 text-xs text-muted-foreground"
                      >
                        {pessoa?.nome ?? "Cidadão"}
                      </span>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          )}

          <Card className="border border-border">
            <CardHeader>
              <CardTitle>Apoiar esta demanda</CardTitle>
              <CardDescription>
                Registre seu apoio para demonstrar que a demanda tem respaldo da comunidade — um
                fator decisivo para transformá-la em projeto legislativo.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
              <Button
                onClick={handleApoiar}
                disabled={apoiando}
                isLoading={apoiando}
                className="w-full"
              >
                Apoiar demanda
              </Button>
              {demanda.status === "convertida_em_projeto" && (
                <p className="mt-3 text-xs text-muted-foreground">
                  Esta demanda já foi convertida em projeto legislativo.
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <Card className="border border-border">
            <CardHeader>
              <CardTitle>Ações do vereador</CardTitle>
              <CardDescription>Converta esta demanda em uma proposta legislativa.</CardDescription>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              {jaConvertido ? (
                <>
                  <p className="text-sm font-semibold text-success-foreground">
                    Já convertida em projeto
                  </p>
                  <Link
                    href={`/projetos/${demanda.projetoId}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline mt-2"
                  >
                    Acessar projeto →
                  </Link>
                </>
              ) : (
                <>
                  <Button
                    onClick={handleConverter}
                    variant="secondary"
                    className="w-full"
                  >
                    Converter em projeto legislativo
                  </Button>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Preencha tipo, ementa, justificativa e o vereador autor. A demanda passará para o
                    status "Convertida em projeto" e será vinculada à nova proposta.
                  </p>
                </>
              )}
            </CardContent>
          </Card>

          <Card className="border border-border">
            <CardHeader>
              <CardTitle>Exemplo: cidadãos de Três Rios</CardTitle>
              <CardDescription>Use esses nomes para testar o apoio (apenas demonstração).</CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
              <ul className="grid grid-cols-1 gap-1 text-xs text-muted-foreground">
                {PESSOAS_TESTE.map((p) => (
                  <li key={p.id} className="flex items-center justify-between py-1">
                    <span>{p.nome}</span>
                    <span className="text-primary">{p.bairro ?? "—"}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
