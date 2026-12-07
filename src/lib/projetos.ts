// Camada de acesso a dados dos projetos legislativos gerados a partir de demandas.

import type { Projeto } from "@/types/modelo";
import { PROJETOS_TESTE, FONTE_TESTE } from "@/data/mock";

export const MODO_REAL = false;

export interface FonteProjeto {
  url: string;
  identificadorOrigem: string;
  tipo: string;
  dataColetaUtc: string;
  hashIntegridade: string;
  quantidadeRegistros: number;
}

export const FONTE_PROJETO: FonteProjeto = {
  url: String(FONTE_TESTE.url),
  identificadorOrigem: String(FONTE_TESTE.identificadorOrigem),
  tipo: String(FONTE_TESTE.tipo),
  dataColetaUtc: String(FONTE_TESTE.dataColeta),
  hashIntegridade: String(FONTE_TESTE.hashIntegridade),
  quantidadeRegistros: Number(PROJETOS_TESTE.length),
};

export interface ProjetoListagem extends Projeto {
  demandasCount: number;
}

export function carregarProjetos(): ProjetoListagem[] {
  return PROJETOS_TESTE.map((p) => ({
    ...p,
    demandasCount: p.demandasOriginais.length,
  }));
}

export async function listarProjetos(opts?: { busca?: string; status?: string; tipo?: string }) {
  await new Promise((resolve) => setTimeout(resolve, 400));
  const itens: ProjetoListagem[] = carregarProjetos();

  let resultado = itens;
  if (opts?.busca) {
    const q = opts.busca.toLowerCase();
    resultado = resultado.filter(
      (p) =>
        p.ementa.toLowerCase().includes(q) ||
        p.numero.toLowerCase().includes(q) ||
        p.justificativa.toLowerCase().includes(q)
    );
  }
  if (opts?.status) {
    resultado = resultado.filter((p) => p.status === opts.status);
  }
  if (opts?.tipo) {
    resultado = resultado.filter((p) => p.tipo === opts.tipo);
  }

  resultado.sort((a, b) => (b.atualizadoEm > a.atualizadoEm ? 1 : -1));

  return { itens: resultado, total: resultado.length, fonte: FONTE_PROJETO, modoReal: MODO_REAL };
}

export async function obterProjeto(id: string) {
  await new Promise((resolve) => setTimeout(resolve, 300));
  const item = carregarProjetos().find((p) => p.id === id);
  if (!item) return null;
  return { item, fonte: FONTE_PROJETO, modoReal: MODO_REAL };
}

export interface NovoProjetoInput {
  tipo: string;
  ementa: string;
  justificativa: string;
  autorId: string;
  demandasOriginais: string[];
}

export async function criarProjeto(dados: NovoProjetoInput) {
  await new Promise((resolve) => setTimeout(resolve, 500));
  const numero = `PL ${String(PROJETOS_TESTE.length + 1).padStart(3, "0")}/2026`;
  const agora = new Date().toISOString();
  const novo: Projeto = {
    id: `proj-${Date.now()}`,
    numero,
    ...dados,
    status: "apresentado",
    apresentadoEm: new Date().toISOString().slice(0, 10),
    criadoEm: agora,
    atualizadoEm: agora,
  };
  (PROJETOS_TESTE as Projeto[]).push(novo);
  return { projeto: novo, fonte: FONTE_PROJETO, modoReal: MODO_REAL };
}
