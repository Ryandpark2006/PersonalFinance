"use client";

import { useMemo } from "react";
import type { TransactionsResponse } from "@/types/plaid";
import { groupByCategory } from "@/lib/plaid/mapTransactions";
import { sumAmounts } from "@/lib/utils/currency";
import { Card } from "@/components/ui/Card";
import { SpendingHero } from "./SpendingHero";
import { SpendingDonutChart } from "./SpendingDonutChart";
import { InsightCards } from "./InsightCards";
import { SimpleTransactionList } from "./SimpleTransactionList";

type BeginnerSpendingViewProps = {
  readonly data: TransactionsResponse;
  readonly selectedAccountId: string | null;
};

export function BeginnerSpendingView({ data, selectedAccountId }: BeginnerSpendingViewProps) {
  const allTransactions = useMemo(
    () => data.categories.flatMap((c) => c.transactions),
    [data]
  );

  const filtered = useMemo(() => {
    if (!selectedAccountId) return allTransactions;
    return allTransactions.filter((t) => t.accountId === selectedAccountId);
  }, [allTransactions, selectedAccountId]);

  const categories = useMemo(() => groupByCategory(filtered), [filtered]);

  const expenses = useMemo(
    () => filtered.filter((t) => t.amount > 0).reduce((sum, t) => sum + t.amount, 0),
    [filtered]
  );

  const income = useMemo(
    () => filtered.filter((t) => t.amount < 0).reduce((sum, t) => sum + Math.abs(t.amount), 0),
    [filtered]
  );

  const totalSpent = useMemo(
    () => sumAmounts(categories.map((c) => c.total)),
    [categories]
  );

  return (
    <div className="h-full flex flex-col gap-2">
      {/* Header */}
      <div className="flex items-center gap-3 flex-shrink-0">
        <h2 className="text-xs font-semibold text-text-primary tracking-tight uppercase">
          My Spending
        </h2>
        <span className="text-[10px] font-mono text-text-muted">Last 30 days</span>
        {selectedAccountId && (
          <span className="text-[9px] font-mono text-accent-blue bg-accent-blue/10 px-1.5 py-0.5 rounded-sm">
            FILTERED
          </span>
        )}
      </div>

      {/* Hero — how much you've spent */}
      <div className="flex-shrink-0">
        <SpendingHero totalExpenses={expenses} income={income} />
      </div>

      {/* Middle row: donut chart + insights */}
      <div className="flex-1 grid grid-cols-2 gap-2 min-h-0">
        <Card title="Where Your Money Goes" className="min-h-0">
          <div className="overflow-y-auto scroll-thin h-full py-2">
            <SpendingDonutChart categories={categories} totalSpent={totalSpent} />
          </div>
        </Card>
        <div className="flex flex-col gap-2 min-h-0">
          <InsightCards
            categories={categories}
            totalExpenses={expenses}
            income={income}
            transactionCount={filtered.filter((t) => t.amount > 0).length}
          />
        </div>
      </div>

      {/* Recent transactions */}
      <Card
        title="Recent Transactions"
        headerRight={
          <span className="text-[9px] font-mono text-text-muted">
            {filtered.length}
          </span>
        }
        className="flex-1 min-h-0"
      >
        <SimpleTransactionList transactions={filtered} />
      </Card>
    </div>
  );
}
