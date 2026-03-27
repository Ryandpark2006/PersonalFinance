"use client";

import { useMemo } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import type { PortfolioSummary } from "@/types/account";
import { buildPortfolioSummary } from "@/lib/plaid/mapInvestments";
import { formatCurrency } from "@/lib/utils/currency";
import { Card } from "@/components/ui/Card";

type BeginnerInvestmentViewProps = {
  readonly portfolio: PortfolioSummary;
  readonly selectedAccountId: string | null;
};

export function BeginnerInvestmentView({ portfolio, selectedAccountId }: BeginnerInvestmentViewProps) {
  const filtered = useMemo(() => {
    if (!selectedAccountId) return portfolio;
    const holdings = portfolio.holdings.filter((h) => h.accountId === selectedAccountId);
    return buildPortfolioSummary(holdings);
  }, [portfolio, selectedAccountId]);

  const isPositive = filtered.totalGainLoss >= 0;
  const returnPct = filtered.totalCostBasis > 0
    ? ((filtered.totalGainLoss / filtered.totalCostBasis) * 100).toFixed(2)
    : "0.00";

  const topHoldings = [...filtered.holdings]
    .sort((a, b) => b.value - a.value)
    .slice(0, 10);

  return (
    <div className="h-full flex flex-col gap-2">
      {/* Header */}
      <div className="flex items-center gap-3 flex-shrink-0">
        <h2 className="text-xs font-semibold text-text-primary tracking-tight uppercase">
          My Investments
        </h2>
        <span className="text-[10px] font-mono text-text-muted">
          {filtered.holdings.length} positions
        </span>
      </div>

      {/* Hero — portfolio value */}
      <div className="card-base p-5 flex-shrink-0">
        <p className="text-text-secondary text-sm mb-1">Your portfolio is worth</p>
        <p className="text-3xl font-bold font-mono text-text-primary mb-2">
          {formatCurrency(filtered.totalValue)}
        </p>
        <div className={`flex items-center gap-2 ${isPositive ? "text-accent" : "text-accent-red"}`}>
          {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          <span className="text-sm font-mono font-bold">
            {isPositive ? "+" : ""}{formatCurrency(filtered.totalGainLoss)}
          </span>
          <span className="text-xs font-mono opacity-70">
            ({isPositive ? "+" : ""}{returnPct}%)
          </span>
        </div>
      </div>

      {/* Top holdings */}
      <Card title="Top Holdings" className="flex-1 min-h-0">
        <div className="overflow-y-auto scroll-thin h-full px-3 pb-2">
          {topHoldings.length === 0 ? (
            <p className="text-[10px] text-text-muted text-center py-4">No holdings</p>
          ) : (
            <div className="space-y-1">
              {topHoldings.map((h) => {
                const gain = h.gainLoss ?? 0;
                const gainPct = h.gainLossPercent ?? 0;
                const positive = gain >= 0;
                return (
                  <div
                    key={h.id}
                    className="flex items-center justify-between py-2 border-b border-border/50 last:border-0"
                  >
                    <div className="min-w-0">
                      <p className="text-[12px] font-mono font-bold text-text-primary">
                        {h.ticker ?? "???"}
                      </p>
                      <p className="text-[9px] text-text-muted truncate max-w-[160px]">
                        {h.name}
                      </p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-[11px] font-mono text-text-primary">
                        {formatCurrency(h.value)}
                      </p>
                      <p className={`text-[9px] font-mono ${positive ? "text-accent" : "text-accent-red"}`}>
                        {positive ? "+" : ""}{formatCurrency(gain)} ({positive ? "+" : ""}{gainPct.toFixed(1)}%)
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
