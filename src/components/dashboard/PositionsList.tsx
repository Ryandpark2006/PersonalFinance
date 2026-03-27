import type { InvestmentHolding } from "@/types/account";
import { PositionRow } from "./PositionRow";

type PositionsListProps = {
  readonly holdings: readonly InvestmentHolding[];
};

export function PositionsList({ holdings }: PositionsListProps) {
  const sorted = [...holdings].sort((a, b) => b.value - a.value);

  return (
    <div className="overflow-y-auto scroll-thin h-full">
      {/* Header */}
      <div className="flex items-center justify-between py-1.5 px-3 border-b border-border sticky top-0 bg-surface">
        <span className="text-[9px] font-mono text-text-muted uppercase tracking-wider">
          Position
        </span>
        <div className="flex items-center gap-6">
          <span className="text-[9px] font-mono text-text-muted uppercase tracking-wider w-10 text-right">Qty</span>
          <span className="text-[9px] font-mono text-text-muted uppercase tracking-wider w-14 text-right">Price</span>
          <span className="text-[9px] font-mono text-text-muted uppercase tracking-wider w-20 text-right">Value</span>
          <span className="text-[9px] font-mono text-text-muted uppercase tracking-wider w-24 text-right">P&L</span>
        </div>
      </div>
      {sorted.length === 0 ? (
        <div className="flex items-center justify-center py-8">
          <span className="text-[10px] text-text-muted">No positions found</span>
        </div>
      ) : (
        sorted.map((holding) => (
          <PositionRow key={holding.id + holding.accountId} holding={holding} />
        ))
      )}
    </div>
  );
}
