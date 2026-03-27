"use client";

import { useState, useMemo, useCallback } from "react";
import { TrendingDown, TrendingUp, CreditCard, ArrowDownRight, DollarSign } from "lucide-react";
import type { TransactionsResponse } from "@/types/plaid";
import type { Category } from "@/types/category";
import type { TimeRange } from "@/lib/utils/date";
import { filterByDateRange } from "@/lib/utils/date";
import { useDebouncedValue } from "@/lib/hooks/useDebouncedValue";
import { filterTransactions } from "@/lib/utils/search";
import { groupByCategory } from "@/lib/plaid/mapTransactions";
import { sumAmounts, formatCurrency } from "@/lib/utils/currency";
import { StatCard } from "./StatCard";
import { SpendingChart } from "./SpendingChart";
import { CategoryBreakdown, type CategoryBudgets } from "./CategoryBreakdown";
import { TransactionFeed } from "./TransactionFeed";
import { ThresholdControl } from "./ThresholdControl";
import { SearchBar } from "@/components/search/SearchBar";
import { Card } from "@/components/ui/Card";

type SpendingViewProps = {
  readonly data: TransactionsResponse;
  readonly selectedAccountId: string | null;
};

const TIME_RANGE_OPTIONS: readonly { readonly value: TimeRange; readonly label: string }[] = [
  { value: "7d", label: "7D" },
  { value: "30d", label: "30D" },
  { value: "all", label: "ALL" },
];

function TimeRangeSelector({
  value,
  onChange,
}: {
  readonly value: TimeRange;
  readonly onChange: (range: TimeRange) => void;
}) {
  return (
    <div className="flex items-center bg-surface-alt rounded-sm border border-border overflow-hidden">
      {TIME_RANGE_OPTIONS.map((option) => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          className={`px-2 py-0.5 text-[9px] font-mono font-semibold transition-colors ${
            value === option.value
              ? "bg-accent-cyan/20 text-accent-cyan"
              : "text-text-muted hover:text-text-secondary"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function SpendingView({ data, selectedAccountId }: SpendingViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [highThreshold, setHighThreshold] = useState<number | null>(null);
  const [budgets, setBudgets] = useState<CategoryBudgets>({});
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [timeRange, setTimeRange] = useState<TimeRange>("30d");
  const debouncedQuery = useDebouncedValue(searchQuery);

  // All transactions from all categories
  const allTransactions = useMemo(
    () => data.categories.flatMap((c) => c.transactions),
    [data]
  );

  // Filter by selected account if one is chosen
  const accountFilteredTransactions = useMemo(() => {
    if (!selectedAccountId) return allTransactions;
    return allTransactions.filter((t) => t.accountId === selectedAccountId);
  }, [allTransactions, selectedAccountId]);

  // Filter by time range
  const timeFilteredTransactions = useMemo(
    () => filterByDateRange(accountFilteredTransactions, timeRange),
    [accountFilteredTransactions, timeRange]
  );

  // Then apply search filter
  const filteredTransactions = useMemo(
    () => filterTransactions(timeFilteredTransactions, debouncedQuery),
    [timeFilteredTransactions, debouncedQuery]
  );

  const filteredCategories = useMemo(
    () => groupByCategory(filteredTransactions),
    [filteredTransactions]
  );

  // Income/expenses based on time-filtered transactions
  const income = useMemo(
    () => timeFilteredTransactions
      .filter((t) => t.amount < 0)
      .reduce((sum, t) => sum + Math.abs(t.amount), 0),
    [timeFilteredTransactions]
  );

  const expenses = useMemo(
    () => timeFilteredTransactions
      .filter((t) => t.amount > 0)
      .reduce((sum, t) => sum + t.amount, 0),
    [timeFilteredTransactions]
  );

  const netCashFlow = income - expenses;

  const filteredTotal = useMemo(
    () => sumAmounts(filteredCategories.map((c) => c.total)),
    [filteredCategories]
  );

  const avgTransaction = useMemo(() => {
    if (filteredTransactions.length === 0) return 0;
    return filteredTotal / filteredTransactions.length;
  }, [filteredTotal, filteredTransactions.length]);

  const overBudgetCount = useMemo(() => {
    return filteredCategories.filter((c) => {
      const limit = budgets[c.category];
      return limit !== null && limit !== undefined && c.total > limit;
    }).length;
  }, [filteredCategories, budgets]);

  const handleBudgetChange = useCallback((category: string, value: number | null) => {
    setBudgets((prev) => ({ ...prev, [category]: value }));
  }, []);

  const handleCategoryClick = useCallback((category: Category) => {
    setSelectedCategory((prev) => (prev === category ? null : category));
  }, []);

  const isOverLimit = highThreshold !== null && expenses > highThreshold;

  const rangeLabel =
    timeRange === "7d" ? "Last 7 days" :
    timeRange === "30d" ? "Last 30 days" : "All time";

  return (
    <div className="h-full flex flex-col gap-2">
      {/* Top: search + threshold */}
      <div className="flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-3">
          <h2 className="text-xs font-semibold text-text-primary tracking-tight uppercase">
            Spending
          </h2>
          <span className="text-[10px] font-mono text-text-muted">{rangeLabel}</span>
          {selectedAccountId && (
            <span className="text-[9px] font-mono text-accent-blue bg-accent-blue/10 px-1.5 py-0.5 rounded-sm">
              ACCOUNT FILTERED
            </span>
          )}
          {selectedCategory && (
            <span className="text-[9px] font-mono text-accent-purple bg-accent-purple/10 px-1.5 py-0.5 rounded-sm">
              {selectedCategory.toUpperCase()}
            </span>
          )}
          {isOverLimit && (
            <span className="text-[9px] font-mono text-accent-orange bg-accent-orange/10 px-1.5 py-0.5 rounded-sm animate-pulse">
              OVER LIMIT
            </span>
          )}
          {overBudgetCount > 0 && (
            <span className="text-[9px] font-mono text-accent-orange bg-accent-orange/10 px-1.5 py-0.5 rounded-sm">
              {overBudgetCount} OVER BUDGET
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <ThresholdControl highValue={highThreshold} onHighChange={setHighThreshold} />
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-5 gap-2 flex-shrink-0">
        <StatCard
          label="Income"
          value={formatCurrency(income)}
          subtitle={rangeLabel}
          icon={TrendingUp}
          color="green"
        />
        <StatCard
          label="Expenses"
          value={formatCurrency(expenses)}
          subtitle={rangeLabel}
          icon={TrendingDown}
          color={isOverLimit ? "orange" : "red"}
        />
        <StatCard
          label="Net Cash Flow"
          value={(netCashFlow >= 0 ? "+" : "") + formatCurrency(netCashFlow)}
          subtitle={netCashFlow >= 0 ? "Surplus" : "Deficit"}
          icon={DollarSign}
          color={netCashFlow >= 0 ? "green" : "red"}
        />
        <StatCard
          label="Transactions"
          value={timeFilteredTransactions.length.toString()}
          subtitle={rangeLabel}
          icon={CreditCard}
          color="blue"
        />
        <StatCard
          label="Avg / Txn"
          value={formatCurrency(avgTransaction)}
          subtitle="Per expense"
          icon={ArrowDownRight}
          color="cyan"
        />
      </div>

      {/* Chart - takes majority */}
      <Card
        title="Cumulative Spending"
        headerRight={<TimeRangeSelector value={timeRange} onChange={setTimeRange} />}
        className="flex-[2] min-h-0"
      >
        <SpendingChart
          transactions={accountFilteredTransactions}
          highThreshold={highThreshold}
          highlightedCategory={selectedCategory}
          timeRange={timeRange}
        />
      </Card>

      {/* Bottom panels */}
      <div className="flex-1 grid grid-cols-2 gap-2 min-h-0">
        <Card title="Category Breakdown" className="min-h-0">
          <div className="overflow-y-auto scroll-thin h-full">
            <CategoryBreakdown
              categories={filteredCategories}
              totalSpent={filteredTotal}
              budgets={budgets}
              onBudgetChange={handleBudgetChange}
              selectedCategory={selectedCategory}
              onCategoryClick={handleCategoryClick}
            />
          </div>
        </Card>
        <Card
          title="Recent Transactions"
          headerRight={
            <span className="text-[9px] font-mono text-text-muted">
              {filteredTransactions.length}
            </span>
          }
          className="min-h-0"
        >
          <TransactionFeed transactions={filteredTransactions} />
        </Card>
      </div>
    </div>
  );
}
