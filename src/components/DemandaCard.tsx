import Link from "next/link";
import { Badge, Card } from "@/components/ui";
import type { DemandaListagem } from "@/lib/demandas";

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

export interface DemandaCardProps extends DemandaListagem {}

export default function DemandaCard({ ...demanda }: DemandaCardProps) {
  const status = STATUS_LABEL[demanda.status] ?? STATUS_LABEL.aberta;
  const prioridade = PRIORIDADE_LABEL[demanda.prioridade] ?? PRIORIDADE_LABEL.media;

  return (
    <Card className="hover:shadow-md transition-shadow border border-border">
      <Link href={`/demandas/${demanda.id}`} className="block h-full">
        <div className="p-5">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 mb-3">
            <div className="flex items-start gap-2">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {demanda.numero}
              </span>
              <Badge variant={status.variant} className="ml-1">
                {status.label}
              </Badge>
            </div>
            <Badge variant={prioridade.variant} className="hidden md:inline-block">
              {prioridade.label}
            </Badge>
          </div>
          <h3 className="text-lg font-semibold text-foreground leading-tight">{demanda.titulo}</h3>
          <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{demanda.descricao}</p>
          <div className="mt-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="font-semibold">{demanda.categoriaNome}</span>
              <span>•</span>
              <span>{demanda.localizacao ?? "—"}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="font-semibold">{demanda.autorNome}</span>
              <span>•</span>
              <span>{demanda.totalApoiadores} apoios</span>
            </div>
          </div>
        </div>
      </Link>
    </Card>
  );
}
