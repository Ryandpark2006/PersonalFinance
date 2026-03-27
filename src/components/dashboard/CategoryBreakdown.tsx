"use client";

import { useState } from "react";
import type { CategorySummary } from "@/types/category";
import { Category } from "@/types/category";
import { formatCurrency } from "@/lib/utils/currency";
import { CATEGORY_COLORS } from "@/lib/utils/chartData";
import { useTheme } from "@/lib/hooks/useTheme";

type CategoryBudgets = Record<string, number | null>;

type CategoryBreakdownProps = {
  readonly categories: readonly CategorySummary[];
  readonly totalSpent: number;
  readonly budgets: CategoryBudgets;
  readonly onBudgetChange: (category: string, value: number | null) => void;
  readonly selectedCategory: Category | null;
  readonly onCategoryClick: (category: Category) => void;
};

const CATEGORY_ICONS: Record<Category, string> = {
  [Category.FoodAndDining]: "F",
  [Category.Shopping]: "S",
  [Category.Transportation]: "T",
  [Category.Housing]: "H",
  [Category.Subscriptions]: "R",
  [Category.Health]: "+",
  [Category.Entertainment]: "E",
  [Category.Education]: "B",
  [Category.PersonalCare]: "P",
  [Category.Gifts]: "G",
  [Category.Income]: "$",
  [Category.Utilities]: "U",
  [Category.Travel]: "A",
  [Category.Uncategorized]: "?",
};

function BudgetInput({
  value,
  onChange,
}: {
  readonly value: number | null;
  readonly onChange: (v: number | null) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [inputVal, setInputVal] = useState(value?.toString() ?? "");

  const handleSubmit = () => {
    setEditing(false);
    const num = parseFloat(inputVal);
    if (!isNaN(num) && num > 0) {
      onChange(num);
    } else if (inputVal === "") {
      onChange(null);
    }
  };

  if (!editing) {
    return (
      <button
        onClick={() => {
          setInputVal(value?.toString() ?? "");
          setEditing(true);
        }}
        className="text-[8px] font-mono text-text-muted hover:text-accent-orange transition-colors"
        title="Set budget limit"
      >
        {value !== null ? `/${formatCurrency(value)}` : "set limit"}
      </button>
    );
  }

  return (
    <input
      autoFocus
      type="text"
      value={inputVal}
      onChange={(e) => setInputVal(e.target.value)}
      onBlur={handleSubmit}
      onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
      placeholder="$0"
      className="w-12 bg-surface-alt border border-accent-orange/30 rounded-sm px-1 py-0 text-[8px] font-mono text-accent-orange placeholder:text-text-muted focus:outline-none"
    />
  );
}

export function CategoryBreakdown({
  categories,
  totalSpent,
  budgets,
  onBudgetChange,
  selectedCategory,
  onCategoryClick,
}: CategoryBreakdownProps) {
  const { palette } = useTheme();
  const nonEmpty = categories.filter((c) => c.transactions.length > 0);

  return (
    <div className="space-y-2 px-3 pb-3">
      {nonEmpty.map((cat) => {
        const budget = budgets[cat.category] ?? null;
        const pct = totalSpent > 0 ? (cat.total / totalSpent) * 100 : 0;
        const budgetPct = budget !== null ? (cat.total / budget) * 100 : null;
        const isOverBudget = budget !== null && cat.total > budget;
        const color = CATEGORY_COLORS[cat.category];
        const isSelected = selectedCategory === cat.category;
        const isFaded = selectedCategory !== null && !isSelected;

        return (
          <button
            key={cat.category}
            onClick={() => onCategoryClick(cat.category)}
            className={`w-full text-left transition-opacity duration-200 ${
              isFaded ? "opacity-30" : "opacity-100"
            } ${isSelected ? "ring-1 ring-accent-cyan/40 rounded-sm" : ""}`}
          >
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <div
                  className="w-4 h-4 rounded-[3px] flex items-center justify-center text-[8px] font-bold text-background"
                  style={{ backgroundColor: color }}
                >
                  {CATEGORY_ICONS[cat.category]}
                </div>
                <span className="text-[11px] text-text-primary">
                  {cat.category}
                </span>
                <span className="text-[9px] text-text-muted font-mono">
                  {cat.transactions.length}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {isOverBudget && (
                  <span className="text-[7px] font-mono text-accent-orange bg-accent-orange/10 px-1 py-0 rounded-sm animate-pulse">
                    OVER
                  </span>
                )}
                <span className={`text-[11px] font-mono font-medium ${
                  isOverBudget ? "text-accent-orange" : "text-text-primary"
                }`}>
                  {formatCurrency(cat.total)}
                </span>
                <span
                  onClick={(e) => e.stopPropagation()}
                  onKeyDown={(e) => e.stopPropagation()}
                >
                  <BudgetInput
                    value={budget}
                    onChange={(v) => onBudgetChange(cat.category, v)}
                  />
                </span>
              </div>
            </div>
            {/* Bar: shows % of budget if set, otherwise % of total */}
            <div className="h-[3px] bg-border rounded-full overflow-hidden relative">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${Math.min(budgetPct ?? pct, 100)}%`,
                  backgroundColor: isOverBudget ? palette.accentOrange : color,
                }}
              />
              {/* Budget marker line */}
              {budget !== null && !isOverBudget && (
                <div
                  className="absolute top-0 h-full w-px bg-accent-orange/60"
                  style={{ left: "100%" }}
                />
              )}
            </div>
            {budget !== null && (
              <div className="flex justify-end mt-0.5">
                <span className="text-[8px] font-mono text-text-muted">
                  {budgetPct !== null ? budgetPct.toFixed(0) : 0}% of budget
                </span>
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}

export type { CategoryBudgets };
