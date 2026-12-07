"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { VEREADORES_TESTE } from "@/data/mock";
import { Card } from "@/components/ui";
import { Badge } from "@/components/ui";
import { Loading } from "@/components/Loading";
import { EmptyState } from "@/components/EmptyState";

export default function VereadoresPage() {
  const [carregando, setCarregando] = useState(true);
  const [vereadores, setVereadores] = useState<any[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVereadores(VEREADORES_TESTE);
      setCarregando(false);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  if (carregando) return <Loading />;
  if (vereadores.length === 0) return <EmptyState titulo="Nenhum vereador encontrado" />;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Vereadores
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Vereadores da Câmara Municipal de Três Rios — legislatura 2025–2028.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {vereadores.map((v) => (
          <Card key={v.id} className="hover:shadow-md transition-shadow border border-border">
            <div className="p-5">
              <div className="flex items-center gap-3 mb-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-secondary-foreground text-sm font-semibold">
                  {v.nome.charAt(0)}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{v.nome}</h3>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    {v.siglaPartido}
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-1 text-sm text-muted-foreground">
                <p className="text-foreground">{v.partido}</p>
                <p>{v.legislatura}</p>
                {v.email && <p>{v.email}</p>}
                {v.telefone && <p>{v.telefone}</p>}
              </div>
              <div className="mt-4 flex gap-2">
                <Link
                  href={`/projetos`}
                  className="flex-1 inline-flex items-center justify-center rounded-md border border-input bg-background px-3 py-2 text-xs font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  Ver projetos
                </Link>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="border border-border rounded-xl bg-secondary/50 p-6">
        <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-3">
          Como os vereadores entram no fluxo
        </h3>
        <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground max-w-md">
          <li>Uma demanda da população é registrada no sistema.</li>
          <li>O vereador converte a demanda em um projeto legislativo.</li>
          <li>O projeto fica vinculado à demanda de origem, com rastreabilidade.</li>
          <li>O andamento do projeto acompanha a pauta da Câmara Municipal.</li>
        </ul>
      </div>
    </div>
  );
}
