import Link from "next/link";
import { Badge, Card } from "@/components/ui";
import type { ProjetoListagem } from "@/lib/projetos";

const STATUS_LABEL: Record<string, { label: string; variant: "default" | "secondary" | "success" | "warning" | "destructive" | "outline" }> = {
  rascunho: { label: "Rascunho", variant: "outline" },
  apresentado: { label: "Apresentado", variant: "default" },
  em_tramitacao: { label: "Em tramitação", variant: "warning" },
  aprovado: { label: "Aprovado", variant: "success" },
  arquivado: { label: "Arquivado", variant: "destructive" },
};

export interface ProjetoCardProps extends ProjetoListagem {}

export default function ProjetoCard({ ...projeto }: ProjetoCardProps) {
  const status = STATUS_LABEL[projeto.status] ?? STATUS_LABEL.rascunho;

  return (
    <Card className="hover:shadow-md transition-shadow border border-border">
      <Link href={`/projetos/${projeto.id}`} className="block h-full">
        <div className="p-5">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 mb-3">
            <div className="flex items-start gap-2">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {projeto.numero}
              </span>
              <Badge variant={status.variant} className="ml-1">
                {status.label}
              </Badge>
            </div>
          </div>
          <h3 className="text-lg font-semibold text-foreground leading-tight">{projeto.tipo}</h3>
          <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{projeto.ementa}</p>
          <div className="mt-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="font-semibold">{projeto.demandasCount} demanda(s) de origem</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="font-semibold">{projeto.atualizadoEm}</span>
            </div>
          </div>
        </div>
      </Link>
    </Card>
  );
}
