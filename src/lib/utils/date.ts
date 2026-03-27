export type TimeRange = "7d" | "30d" | "all";

export function getDateRange(range: TimeRange): {
  readonly startDate: Date;
  readonly endDate: Date;
} {
  const endDate = new Date();
  endDate.setHours(23, 59, 59, 999);

  switch (range) {
    case "7d": {
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - 6);
      startDate.setHours(0, 0, 0, 0);
      return { startDate, endDate };
    }
    case "30d": {
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - 29);
      startDate.setHours(0, 0, 0, 0);
      return { startDate, endDate };
    }
    case "all":
      return {
        startDate: new Date(2000, 0, 1),
        endDate,
      };
  }
}

export function filterByDateRange<
  T extends { readonly date: string }
>(items: readonly T[], range: TimeRange): readonly T[] {
  const { startDate, endDate } = getDateRange(range);
  return items.filter((item) => {
    const d = new Date(item.date + "T00:00:00");
    return d >= startDate && d <= endDate;
  });
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString + "T00:00:00");
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export function formatChartLabel(dateString: string, range: TimeRange): string {
  const date = new Date(dateString + "T00:00:00");
  switch (range) {
    case "7d":
      return date.toLocaleDateString("en-US", { weekday: "short" });
    case "30d":
      return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    case "all":
      return date.toLocaleDateString("en-US", { month: "short", year: "2-digit" });
  }
}

export function getDayOfMonth(dateString: string): number {
  return new Date(dateString + "T00:00:00").getDate();
}

export function getDaysInCurrentMonth(): number {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
}

export function getMonthRange(): {
  readonly startDate: string;
  readonly endDate: string;
} {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const startDate = new Date(year, month, 1).toISOString().split("T")[0];
  const endDate = now.toISOString().split("T")[0];
  return { startDate, endDate };
}

export function getCurrentMonthLabel(): string {
  const now = new Date();
  return now.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
}
