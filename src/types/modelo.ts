// Councilman Management — Modelo de domínio
// Fluxo: Demanda (reclamação da população) → conversão → Projeto legislativo.
// Todos os dados são de demonstração (mock) nesta fase. Nenhum dado pessoal real é coletado.

export type StatusDemanda =
  | "aberta"
  | "em_analise"
  | "convertida_em_projeto"
  | "arquivada";

export type StatusProjeto =
  | "rascunho"
  | "apresentado"
  | "em_tramitacao"
  | "aprovado"
  | "arquivado";

export type Prioridade = "baixa" | "media" | "alta";

export type EscopoMunicipal = "saude" | "educacao" | "infraestrutura" | "meio_ambiente" | "seguranca" | "outro";

export interface Pessoa {
  id: string;
  nome: string;
  email?: string;
  bairro?: string; // bairro de Três Rios
  telefone?: string;
  criadoEm: string;
  atualizadoEm: string;
}

export interface FonteDocumental {
  id: string;
  url: string;
  identificadorOrigem: string;
  tipo: "camara" | "transparencia" | "prefeitura" | "tse" | "outro";
  titulo: string;
  dataPublicacao: string;
  dataColeta: string;
  hashIntegridade: string;
  historicoCorrecoes: Correcao[];
}

export interface Correcao {
  id: string;
  fonteDocumentalId: string;
  data: string;
  descricao: string;
  motivador: string;
}

export interface Categoria {
  id: string;
  nome: string;
  sigla: string; // ex.: SAUDE, EDUC
  descricao?: string;
  cor?: string; // hex
  ativo: boolean;
}

export interface Demanda {
  id: string;
  numero: string; // ex.: DEM-2026-0001
  titulo: string;
  descricao: string;
  localizacao?: string; // bairro/logradouro em Três Rios
  categoriaId: string;
  prioridade: Prioridade;
  status: StatusDemanda;
  autorId: string; // pessoa (cidadão que reportou)
  apoiadores: string[]; // ids de pessoas que apoiam
  projetoId?: string; // projeto legislativo gerado a partir desta demanda
  criadoEm: string;
  atualizadoEm: string;
  fonteDocumentalId?: string;
}

export interface Projeto {
  id: string;
  numero: string; // ex.: PL 001/2026
  tipo: string; // "Projeto de Lei", "Requerimento", "Indicação"
  ementa: string;
  justificativa: string;
  autorId: string; // vereador
  demandasOriginais: string[]; // ids de demandas que originaram este projeto
  status: StatusProjeto;
  apresentadoEm?: string;
  ultimoAndamento?: string;
  fonteDocumentalId?: string;
  criadoEm: string;
  atualizadoEm: string;
}

export interface Apoio {
  id: string;
  demandaId: string;
  pessoaId: string;
  criadoEm: string;
}

export interface Vereador {
  id: string;
  nome: string;
  partido: string;
  siglaPartido: string;
  fotoUrl?: string;
  email?: string;
  telefone?: string;
  legislatura: string;
  ativo: boolean;
}

export interface PageMeta {
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface DadosIndisponiveis {
  motivo: "fonte_nao_disponibilizada" | "em_coletagem" | "nao_aplica" | "erro_coleta";
  fonte?: string;
  ultimaAtualizacao?: string;
}
