export interface ErrorStateProps {
  mensagem: string;
  onTentarNovamente: () => void;
}

export function ErrorState({ mensagem, onTentarNovamente }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <p className="text-sm font-medium text-destructive">{mensagem}</p>
      <button
        key="retry"
        onClick={onTentarNovamente}
        className="mt-4 inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        Tentar novamente
      </button>
    </div>
  );
}
