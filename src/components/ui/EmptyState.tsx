type EmptyStateProps = {
  readonly title: string;
  readonly description: string;
  readonly compact?: boolean;
};

export function EmptyState({ title, description, compact }: EmptyStateProps) {
  return (
    <div className={`flex flex-col items-center justify-center text-center ${compact ? "py-4" : "py-8"}`}>
      <h3 className="text-text-secondary font-medium text-xs mb-1">{title}</h3>
      <p className="text-text-muted text-[10px] max-w-[200px]">{description}</p>
    </div>
  );
}
