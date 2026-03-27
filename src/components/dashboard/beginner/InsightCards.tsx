"use client";

import { useMemo } from "react";
import { ShoppingBag, Calendar, PiggyBank, Receipt } from "lucide-react";
import type { CategorySummary } from "@/types/category";
import { formatCurrency } from "@/lib/utils/currency";
import { getDaysInCurrentMonth } from "@/lib/utils/date";
import { InsightCard } from "./InsightCard";

type InsightCardsProps = {
  readonly categories: readonly CategorySummary[];
  readonly totalExpenses: number;
  readonly income: number;
  readonly transactionCount: number;
};

export function InsightCards({ categories, totalExpenses, income, transactionCount }: InsightCardsProps) {
  const today = new Date().getDate();
  const daysInMonth = getDaysInCurrentMonth();
  const daysRemaining = daysInMonth - today;

  const biggestCategory = useMemo(() => {
    const nonEmpty = categories.filter((c) => c.total > 0);
    if (nonEmpty.length === 0) return null;
    return nonEmpty.reduce((max, c) => (c.total > max.total ? c : max), nonEmpty[0]);
  }, [categories]);

  const dailyAverage = today > 0 ? totalExpenses / today : 0;
  const budget = income > 0 ? income : 3000;
  const budgetRemaining = budget - totalExpenses;

  return (
    <div className="grid grid-cols-2 gap-2">
      <InsightCard
        icon={ShoppingBag}
        title="Biggest Expense"
        value={biggestCategory ? biggestCategory.category : "—"}
        subtitle={biggestCategory ? formatCurrency(biggestCategory.total) : "No spending yet"}
        color="orange"
      />
      <InsightCard
        icon={Calendar}
        title="Daily Average"
        value={formatCurrency(dailyAverage)}
        subtitle={`${daysRemaining} days left this month`}
        color="blue"
      />
      <InsightCard
        icon={PiggyBank}
        title="Budget Remaining"
        value={formatCurrency(Math.abs(budgetRemaining))}
        subtitle={budgetRemaining >= 0 ? "Still available" : "Over budget!"}
        color={budgetRemaining >= 0 ? "green" : "red"}
      />
      <InsightCard
        icon={Receipt}
        title="Transactions"
        value={transactionCount.toString()}
        subtitle="This month"
        color="cyan"
      />
    </div>
  );
}
