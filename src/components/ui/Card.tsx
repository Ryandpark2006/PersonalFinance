type CardProps = {
  readonly children: React.ReactNode;
  readonly className?: string;
  readonly title?: string;
  readonly headerRight?: React.ReactNode;
};

export function Card({ children, className = "", title, headerRight }: CardProps) {
  return (
    <div className={`card-base flex flex-col ${className}`}>
      {title && (
        <div className="flex items-center justify-between px-4 pt-3 pb-2">
          <span className="section-title">{title}</span>
          {headerRight}
        </div>
      )}
      <div className="flex-1 min-h-0">{children}</div>
    </div>
  );
}
