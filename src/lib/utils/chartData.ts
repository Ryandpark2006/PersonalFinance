import { Category, type CategorizedTransaction } from "@/types/category";
import type { TimeRange } from "./date";
import { filterByDateRange, formatChartLabel, getDateRange } from "./date";

export type ChartDataPoint = {
  readonly label: string;
  readonly date: string;
  readonly [key: string]: string | number;
};

const ALL_CATEGORIES: readonly Category[] = Object.values(Category);

function emptyCategories(): Record<string, number> {
  const result: Record<string, number> = {};
  for (const cat of ALL_CATEGORIES) {
    result[cat] = 0;
  }
  return result;
}

/**
 * Generates all date strings between start and end (inclusive), formatted as YYYY-MM-DD.
 */
function generateDateRange(start: Date, end: Date): readonly string[] {
  const dates: string[] = [];
  const current = new Date(start);
  current.setHours(0, 0, 0, 0);
  const endNorm = new Date(end);
  endNorm.setHours(0, 0, 0, 0);

  while (current <= endNorm) {
    dates.push(current.toISOString().split("T")[0]);
    current.setDate(current.getDate() + 1);
  }
  return dates;
}

export function buildChartData(
  transactions: readonly CategorizedTransaction[],
  timeRange: TimeRange
): readonly ChartDataPoint[] {
  const filtered = filterByDateRange(transactions, timeRange);
  const { startDate, endDate } = getDateRange(timeRange);

  // For "all" range, use actual transaction bounds if available
  const effectiveStart =
    timeRange === "all" && filtered.length > 0
      ? new Date(
          Math.min(
            ...filtered.map((t) => new Date(t.date + "T00:00:00").getTime())
          )
        )
      : startDate;

  const allDates = generateDateRange(effectiveStart, endDate);

  // Group daily spending by date
  const dailyTotals = new Map<string, Record<string, number>>();
  for (const txn of filtered) {
    const existing = dailyTotals.get(txn.date) ?? emptyCategories();
    dailyTotals.set(txn.date, {
      ...existing,
      [txn.category]: (existing[txn.category] ?? 0) + Math.abs(txn.amount),
    });
  }

  // Build cumulative data points
  const result: ChartDataPoint[] = [];
  const cumulative = emptyCategories();

  for (const date of allDates) {
    const dailyData = dailyTotals.get(date);
    if (dailyData) {
      for (const cat of ALL_CATEGORIES) {
        cumulative[cat] = (cumulative[cat] ?? 0) + (dailyData[cat] ?? 0);
      }
    }

    const total = ALL_CATEGORIES.reduce(
      (sum, cat) => sum + (cumulative[cat] ?? 0),
      0
    );

    result.push({
      label: formatChartLabel(date, timeRange),
      date,
      ...cumulative,
      total,
    });
  }

  return result;
}

export const CATEGORY_COLORS: Record<Category, string> = {
  [Category.FoodAndDining]: "#FF6B6B",
  [Category.Shopping]: "#4A90D9",
  [Category.Transportation]: "#FFD93D",
  [Category.Housing]: "#00C896",
  [Category.Subscriptions]: "#C084FC",
  [Category.Health]: "#F472B6",
  [Category.Entertainment]: "#FB923C",
  [Category.Education]: "#38BDF8",
  [Category.PersonalCare]: "#A78BFA",
  [Category.Gifts]: "#F9A8D4",
  [Category.Income]: "#34D399",
  [Category.Utilities]: "#94A3B8",
  [Category.Travel]: "#FBBF24",
  [Category.Uncategorized]: "#8B8BA3",
};
