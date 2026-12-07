"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { criarDemanda } from "@/lib/demandas";
import { obterCategorias, PESSOAS_TESTE } from "@/data/mock";
import { Button } from "@/components/ui";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui";
import { Input, Label, Select, Textarea } from "@/components/ui";

export default function NovaDemandaPage() {
  const router = useRouter();
  const [categorias, setCategorias] = useState<{ id: string; nome: string }[]>([]);
  const [carregandoCategorias, setCarregandoCategorias] = useState(true);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [sucesso, setSucesso] = useState<{ numero: string } | null>(null);

  const form = {
    titulo: "",
    descricao: "",
    localizacao: "",
    categoriaId: "",
    prioridade: "media" as const,
    autorId: "",
    autorNome: "",
    autorBairro: "",
  };

  const PRIORIDADES = [
    { value: "baixa", label: "Baixa" },
    { value: "media", label: "Média" },
    { value: "alta", label: "Alta" },
  ];

  async function carregarCategorias() {
    setCarregandoCategorias(true);
    try {
      const cats = await obterCategorias();
      setCategorias(cats.map((c) => ({ id: c.id, nome: c.nome })));
    } finally {
      setCarregandoCategorias(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErro(null);
    setCarregando(true);
    try {
      const { demanda } = await criarDemanda({
        titulo: form.titulo,
        descricao: form.descricao,
        localizacao: form.localizacao || undefined,
        categoriaId: form.categoriaId,
        prioridade: form.prioridade,
        autorId: form.autorId,
      });
      setSucesso({ numero: demanda.numero });
      router.push(`/demandas/${demanda.id}`);
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Falha ao criar demanda");
    } finally {
      setCarregando(false);
    }
  }

  if (sucesso) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success text-success-foreground mb-4 text-xl font-bold">✓</div>
        <h2 className="text-2xl font-semibold text-foreground">Demanda registrada</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          A demanda <strong>{sucesso.numero}</strong> foi criada com status "Aberta" e já pode ser
          acompanhada e convertida em projeto legislativo.
        </p>
        <div className="mt-8 flex gap-3">
          <Link
            href="/demandas"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Ver todas as demandas
          </Link>
          <Button variant="outline" onClick={() => router.push("/demandas/novo")}>
            Registrar outra
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      <div className="flex items-start gap-3 mb-6">
        <span className="flex h-7 w-7 items-center justify-center rounded bg-primary text-primary-foreground text-sm font-semibold">➕</span>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Nova Reclamação</h1>
          <p className="text-sm text-muted-foreground">
            Registre uma demanda da população de Três Rios que poderá se tornar um projeto de lei.
          </p>
        </div>
      </div>

      <Card className="border border-border">
        <CardHeader>
          <CardTitle>Dados da reclamação</CardTitle>
          <CardDescription>
            Preencha com o máximo de detalhes. Quanto mais completa a demanda, mais fácil será
            transformá-la em uma proposta legislativa fundamentada.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <Label htmlFor="titulo">Título da demanda*</Label>
                <Input
                  id="titulo"
                  placeholder="Ex.: Falta de médicos na UBS do Centro"
                  value={form.titulo}
                  onChange={(e) => {
                    form.titulo = e.target.value;
                  }}
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="prioridade">Prioridade*</Label>
                <Select id="prioridade" value={form.prioridade} onChange={(e) => { form.prioridade = e.target.value as any; }}>
                  {PRIORIDADES.map((p) => (
                    <option key={p.value} value={p.value}>
                      {p.label}
                    </option>
                  ))}
                </Select>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="descricao">Descrição detalhada*</Label>
              <Textarea
                id="descricao"
                placeholder="Descreva o problema, o local, quem é afetado e o impacto na comunidade..."
                rows={5}
                value={form.descricao}
                onChange={(e) => {
                  form.descricao = e.target.value;
                }}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <Label htmlFor="localizacao">Localização (bairro/logradouro)</Label>
                <Input
                  id="localizacao"
                  placeholder="Ex.: Rua das Acácias, Vila Isabel"
                  value={form.localizacao}
                  onChange={(e) => {
                    form.localizacao = e.target.value;
                  }}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="categoriaId">Categoria*</Label>
                  <Select
                    id="categoriaId"
                    disabled={carregandoCategorias}
                    value={form.categoriaId}
                    onChange={(e) => { form.categoriaId = e.target.value; }}
                  >
                  <option value="">Selecione uma categoria</option>
                  {carregandoCategorias ? (
                    <option disabled>Carregando…</option>
                  ) : (
                    categorias.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.nome}
                      </option>
                    ))
                  )}
                </Select>
              </div>
            </div>

            <div className="border-t pt-5">
              <h3 className="text-sm font-semibold text-foreground mb-3">Quem está reportando?</h3>
              <p className="text-xs text-muted-foreground mb-3">
                Esses dados ficam registrados com a demanda para permitir acompanhamento e validação
                da origem comunitária.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="autorNome">Nome*</Label>
                  <Input
                    id="autorNome"
                    placeholder="Ex.: Maria Aparecida"
                    value={form.autorNome}
                    onChange={(e) => { form.autorNome = e.target.value; }}
                    required
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="autorBairro">Bairro</Label>
                  <Input
                    id="autorBairro"
                    placeholder="Ex.: Centro"
                    value={form.autorBairro}
                    onChange={(e) => { form.autorBairro = e.target.value; }}
                  />
                </div>
              </div>
            </div>

            {erro && (
              <div className="rounded-md border border-destructive/50 bg-destructive/10 p-3 text-xs text-destructive">
                {erro}
              </div>
            )}

            <div className="flex items-center gap-3 pt-4">
              <Button type="submit" disabled={carregando} isLoading={carregando}>
                Registrar demanda
              </Button>
              <Link
                href="/demandas"
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                Cancelar
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="mt-8 border border-border rounded-xl bg-secondary/50 p-6">
        <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-3">Exemplos de cidadãos de Três Rios (apenas para teste)</h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-muted-foreground">
          {PESSOAS_TESTE.map((p) => (
            <li key={p.id} className="flex items-center gap-2">
              <span className="text-primary">•</span>
              {p.nome} — {p.bairro ?? "—"}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
