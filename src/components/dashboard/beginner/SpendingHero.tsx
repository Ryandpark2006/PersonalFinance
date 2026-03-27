"use client";

import { formatCurrency } from "@/lib/utils/currency";

type SpendingHeroProps = {
  readonly totalExpenses: number;
  readonly income: number;
};

export function SpendingHero({ totalExpenses, income }: SpendingHeroProps) {
  // Budget is based on income, or $3,000 default
  const budget = income > 0 ? income : 3000;
  const percent = Math.min((totalExpenses / budget) * 100, 100);
  const overBudget = totalExpenses > budget;

  // Color shifts: green → orange → red
  const barColor = percent < 60
    ? "bg-accent"
    : percent < 85
    ? "bg-accent-orange"
    : "bg-accent-red";

  const statusText = overBudget
    ? "You've gone over budget!"
    : percent > 75
    ? "Getting close to your limit"
    : "You're doing great!";

  const statusColor = overBudget
    ? "text-accent-red"
    : percent > 75
    ? "text-accent-orange"
    : "text-accent";

  return (
    <div className="card-base p-5">
      <p className="text-text-secondary text-sm mb-1">This month you've spent</p>
      <p className="text-3xl font-bold font-mono text-text-primary mb-1">
        {formatCurrency(totalExpenses)}
      </p>
      <p className={`text-xs font-mono ${statusColor} mb-3`}>{statusText}</p>

      {/* Progress bar */}
      <div className="relative">
        <div className="h-3 bg-surface-alt rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-700 ${barColor}`}
            style={{ width: `${percent}%` }}
          />
        </div>
        <div className="flex justify-between mt-1.5">
          <span className="text-[10px] font-mono text-text-muted">$0</span>
          <span className="text-[10px] font-mono text-text-muted">
            {income > 0 ? `Income: ${formatCurrency(budget)}` : `Budget: ${formatCurrency(budget)}`}
          </span>
        </div>
      </div>
    </div>
  );
}
