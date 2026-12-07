export interface EmptyStateProps {
  titulo: string;
  descricao?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({ titulo, descricao, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <p className="text-lg font-semibold text-foreground">{titulo}</p>
      {descricao && (
        <p className="mt-2 text-sm text-muted-foreground max-w-md">{descricao}</p>
      )}
      {actionLabel && onAction && (
        <button
          key="action"
          onClick={onAction}
          className="mt-6 inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
