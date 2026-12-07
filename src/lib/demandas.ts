// Camada de acesso a dados das demandas (reclamações da população).
// MODO_REAL = false: dados fictícios claramente identificados (apenas para testar a interface).

import type { Demanda } from "@/types/modelo";
import { DEMANDAS_TESTE, CATEGORIAS_TESTE, PESSOAS_TESTE, FONTE_TESTE } from "@/data/mock";

export const MODO_REAL = false;

export interface FonteDemanda {
  url: string;
  identificadorOrigem: string;
  tipo: string;
  dataColetaUtc: string;
  hashIntegridade: string;
  quantidadeRegistros: number;
}

export const FONTE_DEMANDA: FonteDemanda = {
  url: String(FONTE_TESTE.url),
  identificadorOrigem: String(FONTE_TESTE.identificadorOrigem),
  tipo: String(FONTE_TESTE.tipo),
  dataColetaUtc: String(FONTE_TESTE.dataColeta),
  hashIntegridade: String(FONTE_TESTE.hashIntegridade),
  quantidadeRegistros: Number(DEMANDAS_TESTE.length),
};

export interface DemandaListagem extends Demanda {
  categoriaNome: string;
  categoriaSigla: string;
  categoriaCor: string;
  autorNome: string;
  totalApoiadores: number;
}

function carregarDemandas(): DemandaListagem[] {
  return DEMANDAS_TESTE.map((d) => {
    const categoria =
      CATEGORIAS_TESTE.find((c) => c.id === d.categoriaId) ||
      ({ nome: "Outro", sigla: "OUTRO", cor: "#64748b" } as any);
    const autor = PESSOAS_TESTE.find((p) => p.id === d.autorId) || { nome: "—" };
    return {
      ...d,
      categoriaNome: categoria.nome,
      categoriaSigla: categoria.sigla,
      categoriaCor: categoria.cor,
      autorNome: autor.nome,
      totalApoiadores: d.apoiadores.length,
    };
  });
}

export async function listarDemandas(opts?: {
  busca?: string;
  categoria?: string;
  status?: string;
  prioridade?: string;
}) {
  await new Promise((resolve) => setTimeout(resolve, 400));
  const itens: DemandaListagem[] = carregarDemandas();

  let resultado = itens;
  if (opts?.busca) {
    const q = opts.busca.toLowerCase();
    resultado = resultado.filter(
      (d) =>
        d.titulo.toLowerCase().includes(q) ||
        d.descricao.toLowerCase().includes(q) ||
        d.localizacao?.toLowerCase().includes(q) ||
        d.numero.toLowerCase().includes(q)
    );
  }
  if (opts?.categoria) {
    resultado = resultado.filter((d) => d.categoriaId === opts.categoria);
  }
  if (opts?.status) {
    resultado = resultado.filter((d) => d.status === opts.status);
  }
  if (opts?.prioridade) {
    resultado = resultado.filter((d) => d.prioridade === opts.prioridade);
  }

  resultado.sort((a, b) => (b.atualizadoEm > a.atualizadoEm ? 1 : -1));

  return {
    itens: resultado,
    total: resultado.length,
    fonte: FONTE_DEMANDA,
    modoReal: MODO_REAL,
  };
}

export async function obterDemanda(id: string) {
  await new Promise((resolve) => setTimeout(resolve, 300));
  const item = carregarDemandas().find((d) => d.id === id);
  if (!item) return null;
  return { item, fonte: FONTE_DEMANDA, modoReal: MODO_REAL };
}

export interface NovaDemandaInput {
  titulo: string;
  descricao: string;
  localizacao?: string;
  categoriaId: string;
  prioridade: Demanda["prioridade"];
  autorId: string;
}

export async function criarDemanda(dados: NovaDemandaInput) {
  await new Promise((resolve) => setTimeout(resolve, 400));
  const numero = `DEM-2026-${String(DEMANDAS_TESTE.length + 1).padStart(4, "0")}`;
  const agora = new Date().toISOString();
  const nova: Demanda = {
    id: `dem-${Date.now()}`,
    numero,
    ...dados,
    status: "aberta",
    apoiadores: [],
    criadoEm: agora,
    atualizadoEm: agora,
  };
  (DEMANDAS_TESTE as Demanda[]).push(nova);
  return { demanda: nova, fonte: FONTE_DEMANDA, modoReal: MODO_REAL };
}

export interface AdicionarApoioInput {
  demandaId: string;
  pessoaId: string;
}

export async function adicionarApoio(input: AdicionarApoioInput) {
  await new Promise((resolve) => setTimeout(resolve, 200));
  const demanda = DEMANDAS_TESTE.find((d) => d.id === input.demandaId);
  if (!demanda) return null;
  if (!demanda.apoiadores.includes(input.pessoaId)) {
    demanda.apoiadores.push(input.pessoaId);
  }
  demanda.atualizadoEm = new Date().toISOString();
  return { demanda, fonte: FONTE_DEMANDA, modoReal: MODO_REAL };
}

export interface ConverterDemandaInput {
  demandaId: string;
  tipo: string;
  ementa: string;
  justificativa: string;
  autorId: string;
}

export async function converterDemandaEmProjeto(input: ConverterDemandaInput) {
  await new Promise((resolve) => setTimeout(resolve, 500));
  const demanda = DEMANDAS_TESTE.find((d) => d.id === input.demandaId);
  if (!demanda) return null;
  demanda.status = "convertida_em_projeto";
  demanda.projetoId = `proj-${Date.now()}`;
  demanda.atualizadoEm = new Date().toISOString();
  return {
    demanda,
    projetoId: demanda.projetoId,
    modoReal: MODO_REAL,
  };
}
