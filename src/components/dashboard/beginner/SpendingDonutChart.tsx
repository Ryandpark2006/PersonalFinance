"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import type { CategorySummary } from "@/types/category";
import { CATEGORY_COLORS } from "@/lib/utils/chartData";
import { formatCurrency } from "@/lib/utils/currency";

type SpendingDonutChartProps = {
  readonly categories: readonly CategorySummary[];
  readonly totalSpent: number;
};

type TooltipPayloadItem = {
  readonly name: string;
  readonly value: number;
  readonly payload: { readonly fill: string };
};

function DonutTooltip({
  active,
  payload,
}: {
  readonly active?: boolean;
  readonly payload?: readonly TooltipPayloadItem[];
}) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0];
  return (
    <div className="bg-surface border border-border-light rounded-sm px-3 py-2 shadow-2xl">
      <p className="text-[10px] font-mono text-text-primary font-bold">{item.name}</p>
      <p className="text-[9px] font-mono text-text-secondary">{formatCurrency(item.value)}</p>
    </div>
  );
}

export function SpendingDonutChart({ categories, totalSpent }: SpendingDonutChartProps) {
  const data = categories
    .filter((c) => c.total > 0)
    .map((c) => ({
      name: c.category,
      value: c.total,
      color: CATEGORY_COLORS[c.category],
    }));

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="w-full h-48 relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius="55%"
              outerRadius="80%"
              paddingAngle={2}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<DonutTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        {/* Center label */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <p className="text-lg font-bold font-mono text-text-primary">
              {formatCurrency(totalSpent)}
            </p>
            <p className="text-[9px] text-text-muted uppercase">Total</p>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="grid grid-cols-2 gap-x-6 gap-y-1 w-full px-3">
        {data.map((entry) => (
          <div key={entry.name} className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <div
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-[10px] text-text-secondary truncate">{entry.name}</span>
            </div>
            <span className="text-[10px] font-mono text-text-primary">
              {formatCurrency(entry.value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
