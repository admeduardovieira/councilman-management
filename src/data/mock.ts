// DADOS DE DEMONSTRAÇÃO — APENAS PARA TESTES E DEMONSTRAÇÃO DA INTERFACE.
// Não representam pessoas reais nem dados coletados de fontes oficiais.
// Substituir por coleta real de demandas da população de Três Rios na Fase 1.

import type {
  Categoria,
  Demanda,
  FonteDocumental,
  Projeto,
  Vereador,
} from "@/types/modelo";

export const FONTE_TESTE: FonteDocumental = {
  id: "fonte-teste-001",
  url: "https://cmmtresrios.rj.gov.br/demandas",
  identificadorOrigem: "demo-ficticio-001",
  tipo: "camara",
  titulo: "Cadastro de demandas (dados fictícios de teste)",
  dataPublicacao: "2026-12-01",
  dataColeta: "2026-12-01",
  hashIntegridade: "sha256:ficticio",
  historicoCorrecoes: [],
};

export const CATEGORIAS_TESTE: Categoria[] = [
  { id: "cat-saude", nome: "Saúde", sigla: "SAUDE", descricao: "Unidades básicas, hospitais, medicamentos", cor: "#0ea5e9", ativo: true },
  { id: "cat-educacao", nome: "Educação", sigla: "EDUC", descricao: "Escolas, creches, ensino", cor: "#22c55e", ativo: true },
  { id: "cat-infraestrutura", nome: "Infraestrutura", sigla: "INFRA", descricao: "Ruas, iluminação, drenagem, calçadas", cor: "#a855f7", ativo: true },
  { id: "cat-meio_ambiente", nome: "Meio Ambiente", sigla: "AMB", descricao: "Limpeza urbana, praças, arborização", cor: "#16a34a", ativo: true },
  { id: "cat-seguranca", nome: "Segurança", sigla: "SEG", descricao: "Iluminação pública, guarda municipal", cor: "#f59e0b", ativo: true },
  { id: "cat-outro", nome: "Outro", sigla: "OUTRO", descricao: "Demais demandas não classificadas", cor: "#64748b", ativo: true },
];

export const PESSOAS_TESTE: Array<{ id: string; nome: string; bairro?: string }> = [
  { id: "cid-001", nome: "Maria Aparecida", bairro: "Centro" },
  { id: "cid-002", nome: "João da Silva", bairro: "Vila Isabel" },
  { id: "cid-003", nome: "Fernanda Lima", bairro: "Portela" },
  { id: "cid-004", nome: "Carlos Mendes", bairro: "São Sebastião" },
  { id: "cid-005", nome: "Ana Paula Costa", bairro: "Alcântara" },
];

export const VEREADORES_TESTE: Vereador[] = [
  {
    id: "ver-001",
    nome: "Marcos Ribeiro",
    partido: "Republicanos",
    siglaPartido: "REP",
    fotoUrl: "/images/avatar-ficticio.png",
    email: "marcos.ribeiro@cmmtresrios.rj.gov.br",
    telefone: "(24) 99999-0001",
    legislatura: "2025-2028",
    ativo: true,
  },
  {
    id: "ver-002",
    nome: "Luciana Souza",
    partido: "PT",
    siglaPartido: "PT",
    fotoUrl: "/images/avatar-ficticio.png",
    email: "luciana.souza@cmmtresrios.rj.gov.br",
    telefone: "(24) 99999-0002",
    legislatura: "2025-2028",
    ativo: true,
  },
  {
    id: "ver-003",
    nome: "Ricardo Alves",
    partido: "PL",
    siglaPartido: "PL",
    fotoUrl: "/images/avatar-ficticio.png",
    email: "ricardo.alves@cmmtresrios.rj.gov.br",
    telefone: "(24) 99999-0003",
    legislatura: "2025-2028",
    ativo: true,
  },
];

export const DEMANDAS_TESTE: Demanda[] = [
  {
    id: "dem-001",
    numero: "DEM-2026-0001",
    titulo: "Falta de médicos na UBS do Centro",
    descricao:
      "A Unidade Básica de Saúde do Centro tem funcionado com apenas um médico clínico geral. Pacientes aguardam mais de 4 horas por atendimento e faltam medicamentos básicos de hipertensão e diabetes.",
    localizacao: "UBS Centro — Praça São Sebastião",
    categoriaId: "cat-saude",
    prioridade: "alta",
    status: "em_analise",
    autorId: "cid-001",
    apoiadores: ["cid-002", "cid-005"],
    criadoEm: "2026-11-10T10:00:00Z",
    atualizadoEm: "2026-11-12T14:30:00Z",
    fonteDocumentalId: "fonte-teste-001",
  },
  {
    id: "dem-002",
    numero: "DEM-2026-0002",
    titulo: "Iluminação pública quebrada na Rua das Acácias",
    descricao:
      "Vários postes da Rua das Acácias, no bairro Vila Isabel, estão com lâmpadas queimadas há mais de um mês. A escuridão à noite gera insegurança para moradores e estudantes que voltam da escola.",
    localizacao: "Rua das Acácias, Vila Isabel",
    categoriaId: "cat-infraestrutura",
    prioridade: "media",
    status: "aberta",
    autorId: "cid-002",
    apoiadores: [],
    criadoEm: "2026-11-15T09:15:00Z",
    atualizadoEm: "2026-11-15T09:15:00Z",
    fonteDocumentalId: "fonte-teste-001",
  },
  {
    id: "dem-003",
    numero: "DEM-2026-0003",
    titulo: "Reforma da quadra da Escola Municipal Portela",
    descricao:
      "A quadra poliesportiva da Escola Municipal de Portela está com o piso trincado e aros sem rede. Crianças não podem praticar educação física com segurança.",
    localizacao: "Escola Municipal Portela",
    categoriaId: "cat-educacao",
    prioridade: "media",
    status: "aberta",
    autorId: "cid-003",
    apoiadores: ["cid-004"],
    criadoEm: "2026-11-18T11:45:00Z",
    atualizadoEm: "2026-11-19T08:00:00Z",
    fonteDocumentalId: "fonte-teste-001",
  },
  {
    id: "dem-004",
    numero: "DEM-2026-0004",
    titulo: "Descarte irregular de lixo na Praça do bairro Alcântara",
    descricao:
      "Entulhos e lixo doméstico são deixados constantemente na Praça do bairro Alcântara, atraindo pragas e gerando mau cheiro. Necessita de coleta mais frequente e fiscalização.",
    localizacao: "Praça Alcântara",
    categoriaId: "cat-meio_ambiente",
    prioridade: "baixa",
    status: "arquivada",
    autorId: "cid-005",
    apoiadores: [],
    criadoEm: "2026-10-25T16:20:00Z",
    atualizadoEm: "2026-11-05T17:10:00Z",
    fonteDocumentalId: "fonte-teste-001",
  },
  {
    id: "dem-005",
    numero: "DEM-2026-0005",
    titulo: "Criação de linha de ônibus direta Centro ↔ Portela",
    descricao:
      "Moradores de Portela dependem de dois ônibus para chegar ao Centro. Solicita-se linha direta ou aumento da frota nos horários de pico (6h-8h e 17h-19h).",
    localizacao: "Portela ↔ Centro",
    categoriaId: "cat-infraestrutura",
    prioridade: "alta",
    status: "convertida_em_projeto",
    autorId: "cid-003",
    apoiadores: ["cid-001", "cid-004", "cid-005"],
    projetoId: "proj-001",
    criadoEm: "2026-11-20T13:10:00Z",
    atualizadoEm: "2026-11-22T10:00:00Z",
    fonteDocumentalId: "fonte-teste-001",
  },
];

export const PROJETOS_TESTE: Projeto[] = [
  {
    id: "proj-001",
    numero: "PL 001/2026",
    tipo: "Projeto de Lei",
    ementa:
      "Cria a Linha Direta de Transporte Público entre os bairros de Portela e Centro de Três Rios nos horários de pico.",
    justificativa:
      "Originado da demanda DEM-2026-0005, registrada por moradores de Portela que relatam depender de dois ônibus para acessar o Centro. A linha direta reduz o tempo de deslocamento e melhora o acesso a serviços de saúde, educação e comércio.",
    autorId: "ver-001",
    demandasOriginais: ["dem-005"],
    status: "apresentado",
    apresentadoEm: "2026-11-25",
    ultimoAndamento: "Apresentado na sessão ordinária de 25/11/2026",
    fonteDocumentalId: "fonte-teste-001",
    criadoEm: "2026-11-22T10:00:00Z",
    atualizadoEm: "2026-11-25T16:00:00Z",
  },
];

export function obterCategorias() {
  return CATEGORIAS_TESTE;
}

export function obterVereadoresDemo() {
  return VEREADORES_TESTE;
}
