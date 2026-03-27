import type { InvestmentHolding } from "@/types/account";
import { formatCurrency } from "@/lib/utils/currency";

type PositionRowProps = {
  readonly holding: InvestmentHolding;
};

export function PositionRow({ holding }: PositionRowProps) {
  const gainLoss = holding.gainLoss ?? 0;
  const gainLossPercent = holding.gainLossPercent ?? 0;
  const isPositive = gainLoss >= 0;

  return (
    <div className="flex items-center justify-between py-2 px-3 hover:bg-surface-hover transition-colors border-b border-border/50 last:border-0">
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono font-semibold text-text-primary">
              {holding.ticker ?? "N/A"}
            </span>
            <span className="text-[9px] text-text-muted uppercase">
              {holding.type}
            </span>
          </div>
          <p className="text-[10px] text-text-secondary truncate max-w-[200px]">
            {holding.name}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-6 flex-shrink-0">
        <div className="text-right">
          <p className="text-[10px] text-text-muted">QTY</p>
          <p className="text-[11px] font-mono text-text-primary">
            {holding.quantity.toFixed(holding.quantity % 1 === 0 ? 0 : 2)}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-text-muted">PRICE</p>
          <p className="text-[11px] font-mono text-text-primary">
            {formatCurrency(holding.price)}
          </p>
        </div>
        <div className="text-right w-20">
          <p className="text-[10px] text-text-muted">VALUE</p>
          <p className="text-[11px] font-mono font-medium text-text-primary">
            {formatCurrency(holding.value)}
          </p>
        </div>
        <div className="text-right w-24">
          <p className="text-[10px] text-text-muted">P&L</p>
          <p className={`text-[11px] font-mono font-medium ${
            isPositive ? "text-accent" : "text-accent-red"
          }`}>
            {isPositive ? "+" : ""}{formatCurrency(gainLoss)}
            <span className="text-[9px] ml-1">
              ({isPositive ? "+" : ""}{gainLossPercent.toFixed(2)}%)
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
