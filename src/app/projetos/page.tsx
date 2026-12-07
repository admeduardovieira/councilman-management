"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { listarProjetos, type ProjetoListagem } from "@/lib/projetos";
import { Loading } from "@/components/Loading";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import ProjetoCard from "@/components/ProjetoCard";
import { Button, Card } from "@/components/ui";

const STATUS_OPCOES: { value: string; label: string }[] = [
  { value: "rascunho", label: "Rascunho" },
  { value: "apresentado", label: "Apresentado" },
  { value: "em_tramitacao", label: "Em tramitação" },
  { value: "aprovado", label: "Aprovado" },
  { value: "arquivado", label: "Arquivado" },
];

const TIPO_OPCOES: { value: string; label: string }[] = [
  { value: "Projeto de Lei", label: "Projeto de Lei" },
  { value: "Requerimento", label: "Requerimento" },
  { value: "Indicação", label: "Indicação" },
];

export default function ProjetosPage() {
  const [itens, setItens] = useState<ProjetoListagem[]>([]);
  const [fonte, setFonte] = useState<any>(null);
  const [modoReal, setModoReal] = useState(false);
  const [busca, setBusca] = useState("");
  const [statusSelecionado, setStatusSelecionado] = useState("");
  const [tipoSelecionado, setTipoSelecionado] = useState("");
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
        const resultado = await listarProjetos({
          busca,
          status: statusSelecionado || undefined,
          tipo: tipoSelecionado || undefined,
        });
        if (!mountedRef.current) return;
        setItens(resultado.itens);
        setFonte(resultado.fonte ?? null);
        setModoReal(resultado.modoReal ?? false);
      } catch (e) {
        if (!mountedRef.current) return;
        setErro(e instanceof Error ? e.message : "Falha ao carregar projetos");
      } finally {
        if (mountedRef.current) setCarregando(false);
      }
    }

    void carregar();
    return () => {
      mountedRef.current = false;
    };
  }, [busca, statusSelecionado, tipoSelecionado]);

  const total = itens.length;

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Projetos Legislativos
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            {total} projeto{total !== 1 ? "s" : ""} gerado{total !== 1 ? "s" : ""} a partir de
            demandas da população.
          </p>
        </div>
        <div className="mt-6 lg:mt-0 flex items-center gap-3">
          <Link
            href="/demandas/novo"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold transition-colors hover:bg-secondary"
          >
            <span className="text-xs">➕</span>
            Nova reclamação
          </Link>
        </div>
      </div>

      {fonte && (
        <Card className="border border-border">
          <div className="p-4">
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
              <div>
                <p className="font-semibold text-foreground">
                  Fonte: {fonte.identificadorOrigem ?? "—"}
                </p>
                <p className="text-xs text-muted-foreground truncate md:max-w-xs" title={fonte.url ?? ""}>
                  {fonte.url ?? "—"}
                </p>
                <p className="text-xs text-muted-foreground">
                  Coletado em {fonte.dataColetaUtc ?? "—"} (UTC)
                  &#8226; {fonte.quantidadeRegistros ?? "—"} registros
                  &#8226; Hash SHA-256: {fonte.hashIntegridade ?? "—"}
                </p>
                {!modoReal && (
                  <p className="mt-1 text-xs text-warning-foreground font-medium">
                    Dados de demonstração apenas para testar a interface.
                  </p>
                )}
              </div>
            </div>
          </div>
        </Card>
      )}

      <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4">
        <input
          type="search"
          placeholder="Buscar projeto por número, ementa ou justificativa"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className="w-full rounded-xl border border-input bg-background px-4 py-2.5 pl-10 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 dark:bg-secondary dark:text-foreground"
          aria-label="Buscar projeto"
        />
        <div className="relative w-full lg:w-64">
          <select
            value={statusSelecionado}
            onChange={(e) => setStatusSelecionado(e.target.value)}
            className="w-full rounded-xl border border-input bg-background px-4 py-2.5 pl-10 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 dark:bg-secondary dark:text-foreground"
            aria-label="Filtrar por status"
          >
            <option value="">Todos os status</option>
            {STATUS_OPCOES.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
        <div className="relative w-full lg:w-64">
          <select
            value={tipoSelecionado}
            onChange={(e) => setTipoSelecionado(e.target.value)}
            className="w-full rounded-xl border border-input bg-background px-4 py-2.5 pl-10 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 dark:bg-secondary dark:text-foreground"
            aria-label="Filtrar por tipo"
          >
            <option value="">Todos os tipos</option>
            {TIPO_OPCOES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {carregando ? (
        <Loading />
      ) : erro ? (
        <ErrorState
          mensagem={erro}
          onTentarNovamente={() => {
            const fn = carregarRef.current;
            if (!fn) return;
            setCarregando(true);
            setErro(null);
            void fn();
          }}
        />
      ) : total === 0 ? (
        <EmptyState
          titulo="Nenhum projeto encontrado"
          descricao="Tente ajustar a busca ou os filtros de status e tipo."
        />
      ) : (
        <>
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {total} projeto{total !== 1 ? "s" : ""} encontrado{total !== 1 ? "s" : ""}
            </p>
          </div>
          <ul role="list" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {itens.map((p) => (
              <ProjetoCard key={p.id} {...p} />
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
