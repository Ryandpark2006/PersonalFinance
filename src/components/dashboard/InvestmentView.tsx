"use client";

import { useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from "recharts";
import type { PortfolioSummary } from "@/types/account";
import { buildPortfolioSummary } from "@/lib/plaid/mapInvestments";
import { formatCurrency } from "@/lib/utils/currency";
import { InvestmentSummary } from "./InvestmentSummary";
import { PositionsList } from "./PositionsList";
import { Card } from "@/components/ui/Card";
import { useTheme } from "@/lib/hooks/useTheme";

type InvestmentViewProps = {
  readonly portfolio: PortfolioSummary;
  readonly selectedAccountId: string | null;
};

type TooltipPayloadItem = {
  readonly payload: {
    readonly ticker: string;
    readonly value: number;
    readonly gainLoss: number;
  };
};

function CustomTooltip({
  active,
  payload,
}: {
  readonly active?: boolean;
  readonly payload?: readonly TooltipPayloadItem[];
}) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }
  const data = payload[0].payload;
  const isPositive = data.gainLoss >= 0;

  return (
    <div className="bg-surface border border-border-light rounded-sm px-3 py-2 shadow-2xl">
      <p className="text-[10px] font-mono font-bold text-text-primary">{data.ticker}</p>
      <p className="text-[9px] font-mono text-text-secondary">
        Value: {formatCurrency(data.value)}
      </p>
      <p className={`text-[9px] font-mono ${isPositive ? "text-accent" : "text-accent-red"}`}>
        P&L: {isPositive ? "+" : ""}{formatCurrency(data.gainLoss)}
      </p>
    </div>
  );
}

export function InvestmentView({ portfolio, selectedAccountId }: InvestmentViewProps) {
  const { palette } = useTheme();
  // Filter holdings by selected account, or show all
  const filteredPortfolio = useMemo(() => {
    if (!selectedAccountId) return portfolio;
    const filtered = portfolio.holdings.filter(
      (h) => h.accountId === selectedAccountId
    );
    return buildPortfolioSummary(filtered);
  }, [portfolio, selectedAccountId]);

  const chartData = filteredPortfolio.holdings
    .filter((h) => h.ticker)
    .sort((a, b) => b.value - a.value)
    .slice(0, 15)
    .map((h) => ({
      ticker: h.ticker ?? "?",
      value: h.value,
      gainLoss: h.gainLoss ?? 0,
    }));

  return (
    <div className="h-full flex flex-col gap-2">
      <div className="flex items-center gap-3 flex-shrink-0">
        <h2 className="text-xs font-semibold text-text-primary tracking-tight uppercase">
          Investments
        </h2>
        <span className="text-[10px] font-mono text-text-muted">
          {filteredPortfolio.holdings.length} positions
        </span>
        {selectedAccountId && (
          <span className="text-[9px] font-mono text-accent-purple bg-accent-purple/10 px-1.5 py-0.5 rounded-sm">
            FILTERED
          </span>
        )}
      </div>

      {/* Stats row */}
      <div className="flex-shrink-0">
        <InvestmentSummary portfolio={filteredPortfolio} />
      </div>

      {/* Chart */}
      <Card title="Holdings by Value" className="flex-[2] min-h-0">
        <div className="w-full h-full px-1 pb-1">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 4, right: 4, left: -16, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke={palette.surfaceAlt} vertical={false} />
              <XAxis
                dataKey="ticker"
                stroke={palette.textMuted}
                fontSize={9}
                fontFamily="JetBrains Mono, monospace"
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke={palette.textMuted}
                fontSize={9}
                fontFamily="JetBrains Mono, monospace"
                tickLine={false}
                axisLine={false}
                tickFormatter={(value: number) => `$${value}`}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: palette.surfaceAlt }} />
              <Bar dataKey="value" radius={[2, 2, 0, 0]}>
                {chartData.map((entry) => (
                  <Cell
                    key={entry.ticker}
                    fill={entry.gainLoss >= 0 ? palette.accent : palette.accentRed}
                    fillOpacity={0.7}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Positions list */}
      <Card title="All Positions" className="flex-1 min-h-0">
        <PositionsList holdings={filteredPortfolio.holdings} />
      </Card>
    </div>
  );
}
