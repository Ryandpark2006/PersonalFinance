"use client";

import { useMemo } from "react";
import {
  ComposedChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  ReferenceLine,
  Label,
} from "recharts";
import type { CategorizedTransaction } from "@/types/category";
import { Category } from "@/types/category";
import type { TimeRange } from "@/lib/utils/date";
import { buildChartData, CATEGORY_COLORS } from "@/lib/utils/chartData";
import { formatCurrency } from "@/lib/utils/currency";
import { useTheme } from "@/lib/hooks/useTheme";

type SpendingChartProps = {
  readonly transactions: readonly CategorizedTransaction[];
  readonly highThreshold: number | null;
  readonly highlightedCategory: Category | null;
  readonly timeRange: TimeRange;
};

const CATEGORIES_TO_SHOW: readonly Category[] = Object.values(Category).filter(
  (c) => c !== Category.Uncategorized
);

const CATEGORY_SHORT_LABELS: Record<Category, string> = {
  [Category.FoodAndDining]: "FOOD",
  [Category.Shopping]: "SHOP",
  [Category.Transportation]: "TRNS",
  [Category.Housing]: "HOME",
  [Category.Subscriptions]: "SUBS",
  [Category.Health]: "HLTH",
  [Category.Entertainment]: "ENTR",
  [Category.Education]: "EDU",
  [Category.PersonalCare]: "CARE",
  [Category.Gifts]: "GIFT",
  [Category.Income]: "INC",
  [Category.Utilities]: "UTIL",
  [Category.Travel]: "TRVL",
  [Category.Uncategorized]: "OTHR",
};

type TooltipPayloadItem = {
  readonly name: string;
  readonly value: number;
  readonly color: string;
};

function CustomTooltip({
  active,
  payload,
  label,
}: {
  readonly active?: boolean;
  readonly payload?: readonly TooltipPayloadItem[];
  readonly label?: string;
}) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  const totalItem = payload.find((item) => item.name === "total");
  const categoryItems = payload.filter(
    (item) => item.name !== "total" && item.value > 0
  );

  return (
    <div className="bg-surface border border-border-light rounded-sm px-3 py-2 shadow-2xl">
      <div className="flex items-center justify-between gap-8 mb-1.5 pb-1 border-b border-border">
        <span className="text-[9px] font-mono text-text-muted">{label}</span>
        <span className="text-[10px] font-mono font-bold text-text-primary">
          {totalItem ? formatCurrency(totalItem.value) : ""}
        </span>
      </div>
      <div className="space-y-0.5">
        {categoryItems.map((item) => (
          <div key={item.name} className="flex items-center justify-between gap-6">
            <div className="flex items-center gap-1.5">
              <div
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-[9px] text-text-secondary">{item.name}</span>
            </div>
            <span className="text-[9px] font-mono text-text-primary">
              {formatCurrency(item.value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Renders a small colored label at the right end of a line */
function EndpointLabel({
  viewBox,
  value,
  color,
}: {
  readonly viewBox?: { readonly x?: number; readonly y?: number };
  readonly value?: string;
  readonly color: string;
}) {
  if (!viewBox?.x || !viewBox?.y) return null;
  return (
    <text
      x={(viewBox.x ?? 0) + 4}
      y={viewBox.y ?? 0}
      fill={color}
      fontSize={8}
      fontFamily="JetBrains Mono, monospace"
      fontWeight={600}
      dominantBaseline="middle"
    >
      {value}
    </text>
  );
}

function getTickInterval(dataLength: number, range: TimeRange): number | "preserveStartEnd" {
  if (range === "7d") return 0; // show all 7 days
  if (range === "30d") return Math.max(Math.floor(dataLength / 8), 1);
  return Math.max(Math.floor(dataLength / 6), 1);
}

export function SpendingChart({
  transactions,
  highThreshold,
  highlightedCategory,
  timeRange,
}: SpendingChartProps) {
  const chartData = useMemo(
    () => buildChartData(transactions, timeRange),
    [transactions, timeRange]
  );
  const { palette } = useTheme();

  // Find the last data point index that has any spending (for label positioning)
  const lastDataIndex = useMemo(() => {
    for (let i = chartData.length - 1; i >= 0; i--) {
      if ((chartData[i].total as number) > 0) return i;
    }
    return chartData.length - 1;
  }, [chartData]);

  // Get the value at the last meaningful point for each category
  const endpointValues = useMemo(() => {
    const lastPoint = chartData[lastDataIndex];
    if (!lastPoint) return {};
    const values: Record<string, number> = {};
    for (const cat of CATEGORIES_TO_SHOW) {
      values[cat] = (lastPoint[cat] as number) ?? 0;
    }
    return values;
  }, [chartData, lastDataIndex]);

  const tickInterval = getTickInterval(chartData.length, timeRange);

  return (
    <div className="w-full h-full px-1 pb-1">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={chartData as unknown as Record<string, unknown>[]}
          margin={{ top: 4, right: 44, left: -16, bottom: 0 }}
        >
          <defs>
            <linearGradient id="gradient-total" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={palette.textPrimary} stopOpacity={0.08} />
              <stop offset="100%" stopColor={palette.textPrimary} stopOpacity={0.01} />
            </linearGradient>
            {CATEGORIES_TO_SHOW.map((category) => (
              <linearGradient
                key={category}
                id={`gradient-${category}`}
                x1="0" y1="0" x2="0" y2="1"
              >
                <stop
                  offset="0%"
                  stopColor={CATEGORY_COLORS[category]}
                  stopOpacity={0.12}
                />
                <stop
                  offset="100%"
                  stopColor={CATEGORY_COLORS[category]}
                  stopOpacity={0.01}
                />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke={palette.surfaceAlt}
            vertical={false}
          />
          <XAxis
            dataKey="label"
            stroke={palette.textMuted}
            fontSize={9}
            fontFamily="JetBrains Mono, monospace"
            tickLine={false}
            axisLine={false}
            interval={tickInterval}
          />
          <YAxis
            stroke={palette.textMuted}
            fontSize={9}
            fontFamily="JetBrains Mono, monospace"
            tickLine={false}
            axisLine={false}
            tickFormatter={(value: number) => `$${value}`}
          />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{ stroke: palette.borderLight, strokeWidth: 1, strokeDasharray: "3 3" }}
          />
          {/* High threshold line */}
          {highThreshold !== null && (
            <ReferenceLine
              y={highThreshold}
              stroke={palette.accentOrange}
              strokeDasharray="6 3"
              strokeWidth={1}
              label={{
                value: `LIMIT $${highThreshold}`,
                position: "right",
                fill: palette.accentOrange,
                fontSize: 9,
                fontFamily: "JetBrains Mono, monospace",
              }}
            />
          )}
          {/* Total spending — bold white line with subtle fill */}
          <Area
            type="monotone"
            dataKey="total"
            fill="url(#gradient-total)"
            stroke={palette.textPrimary}
            strokeWidth={highlightedCategory === null ? 2 : 0.8}
            strokeOpacity={highlightedCategory === null ? 0.9 : 0.3}
            fillOpacity={highlightedCategory === null ? 1 : 0.3}
            dot={false}
            name="total"
          >
            {highlightedCategory === null && (
              <Label
                value="TOTAL"
                position="right"
                content={<EndpointLabel color={palette.textPrimary} />}
              />
            )}
          </Area>
          {/* Category lines */}
          {CATEGORIES_TO_SHOW.map((category) => {
            const isHighlighted = highlightedCategory === null || highlightedCategory === category;
            const hasValue = (endpointValues[category] ?? 0) > 0;
            return (
              <Area
                key={category}
                type="monotone"
                dataKey={category}
                fill={`url(#gradient-${category})`}
                stroke={CATEGORY_COLORS[category]}
                strokeWidth={isHighlighted ? 2 : 0.8}
                strokeOpacity={isHighlighted ? 1 : 0.12}
                fillOpacity={isHighlighted ? 0.6 : 0.03}
                dot={false}
                activeDot={isHighlighted ? {
                  r: 3,
                  fill: CATEGORY_COLORS[category],
                  strokeWidth: 0,
                } : false}
              >
                {isHighlighted && hasValue && (
                  <Label
                    value={CATEGORY_SHORT_LABELS[category]}
                    position="right"
                    content={<EndpointLabel color={CATEGORY_COLORS[category]} />}
                  />
                )}
              </Area>
            );
          })}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
