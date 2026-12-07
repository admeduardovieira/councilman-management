import Link from "next/link";
import { obterDemanda } from "@/lib/demandas";
import { listarProjetos } from "@/lib/projetos";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui";
import { Button } from "@/components/ui";

export interface Estatistica {
  valor: number | string;
  label: string;
  subtitulo?: string;
  href?: string;
}

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="max-w-4xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground mb-4">
          Três Rios — RJ
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          Councilman Management
        </h1>
        <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
          Receba reclamações da população de Três Rios, organize as demandas e converta-as em
          projetos legislativos. A legitimidade da pauta vem do fluxo contínuo de escuta da
          comunidade — uma fonte perene de pautas para o mandato do vereador.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <Link
            href="/demandas"
            className="flex-1 bg-primary text-primary-foreground px-6 py-3 rounded-xl text-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            Acessar Demandas
          </Link>
          <Link
            href="/projetos"
            className="flex-1 border border-input bg-background px-6 py-3 rounded-xl text-lg font-semibold hover:bg-secondary transition-colors"
          >
            Ver Projetos Legislativos
          </Link>
        </div>
      </section>

      <section className="border border-border rounded-2xl bg-secondary/50 p-8 md:p-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-6">
          <div>
            <h2 className="text-2xl font-semibold text-foreground">Fluxo: de reclamação a projeto</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Cada demanda registrada pode ser convertida em uma proposta legislativa assinada por
              um vereador, com rastreabilidade da origem comunitária.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { valor: "1", label: "Reclamação", subtitulo: "Cidadão registra uma demanda", href: "/demandas/novo" },
            { valor: "2", label: "Organização", subtitulo: "Demandas agrupadas por categoria e prioridade", href: "/demandas" },
            { valor: "3", label: "Conversão", subtitulo: "Demanda vira projeto legislativo do vereador", href: "/projetos" },
            { valor: "4", label: "Pauta", subtitulo: "Projeto entra na agenda da Câmara Municipal", href: "/projetos" },
          ].map((etapa) => (
            <Card key={etapa.valor} className="border border-border p-5">
              <CardHeader>
                <span className="flex h-8 w-8 items-center justify-center rounded bg-primary text-primary-foreground text-sm font-bold">
                  {etapa.valor}
                </span>
                <CardTitle className="text-base">{etapa.label}</CardTitle>
                <CardDescription>{etapa.subtitulo}</CardDescription>
              </CardHeader>
              <CardContent className="pt-4">
                {etapa.href && (
                  <Link href={etapa.href} className="text-sm font-semibold text-primary hover:underline">
                    Acessar →
                  </Link>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="border border-border rounded-xl bg-background p-8 md:p-12">
        <h2 className="text-2xl font-semibold text-foreground mb-6">Como usar</h2>
        <ol className="list-disc list-inside space-y-3 text-sm text-muted-foreground max-w-xl">
          <li>
            Acesse <strong>Nova Reclamação</strong> para registrar uma demanda da população.
          </li>
          <li>
            Acompanhe todas as demandas em <strong>Demandas</strong>, filtrando por categoria,
            prioridade e status.
          </li>
          <li>
            Converta uma demanda em <strong>Projeto Legislativo</strong> vinculando-a a um vereador.
          </li>
          <li>
            Consulte <strong>Projetos</strong> para ver o andamento de cada proposta na Câmara.
          </li>
        </ol>
      </section>

      <section className="border border-border rounded-xl bg-background p-8 md:p-12">
        <div className="flex items-start gap-3 mb-6">
          <span className="flex h-7 w-7 items-center justify-center rounded bg-primary text-primary-foreground text-sm font-semibold">!</span>
          <div>
            <p className="font-semibold text-foreground">Dados de demonstração</p>
            <p className="text-xs text-muted-foreground">
              As demandas, projetos e vereadores exibidos são fictícios e servem apenas para
              testar a interface. Nenhum dado pessoal real é coletado nesta fase.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
