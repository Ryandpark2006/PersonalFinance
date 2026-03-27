"use client";

import { useMemo } from "react";
import type { CategorizedTransaction } from "@/types/category";
import { CATEGORY_COLORS } from "@/lib/utils/chartData";
import { formatCurrency } from "@/lib/utils/currency";

type SimpleTransactionListProps = {
  readonly transactions: readonly CategorizedTransaction[];
};

export function SimpleTransactionList({ transactions }: SimpleTransactionListProps) {
  const sorted = useMemo(
    () => [...transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 25),
    [transactions]
  );

  if (sorted.length === 0) {
    return (
      <p className="text-[10px] text-text-muted text-center py-4">
        No transactions yet
      </p>
    );
  }

  return (
    <div className="space-y-0.5 overflow-y-auto scroll-thin h-full px-3 pb-2">
      {sorted.map((txn) => (
        <div
          key={txn.id}
          className="flex items-center justify-between py-1.5 border-b border-border/50 last:border-0"
        >
          <div className="flex items-center gap-2 min-w-0">
            <div
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ backgroundColor: CATEGORY_COLORS[txn.category] }}
            />
            <div className="min-w-0">
              <p className="text-[11px] text-text-primary truncate">
                {txn.merchantName ?? txn.name}
              </p>
              <p className="text-[9px] text-text-muted">{txn.category}</p>
            </div>
          </div>
          <span className={`text-[11px] font-mono flex-shrink-0 ml-2 ${
            txn.amount < 0 ? "text-accent" : "text-text-primary"
          }`}>
            {txn.amount < 0 ? "+" : "-"}{formatCurrency(Math.abs(txn.amount))}
          </span>
        </div>
      ))}
    </div>
  );
}
