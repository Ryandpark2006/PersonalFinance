import { formatCurrency } from "@/lib/utils/currency";
import type { PortfolioSummary } from "@/types/account";

type InvestmentSummaryProps = {
  readonly portfolio: PortfolioSummary;
};

export function InvestmentSummary({ portfolio }: InvestmentSummaryProps) {
  const isPositive = portfolio.totalGainLoss >= 0;

  return (
    <div className="grid grid-cols-4 gap-2">
      <div className="card-base px-4 py-3">
        <p className="stat-label">Portfolio Value</p>
        <p className="stat-value mt-1 text-accent-cyan glow-cyan">
          {formatCurrency(portfolio.totalValue)}
        </p>
      </div>
      <div className="card-base px-4 py-3">
        <p className="stat-label">Cost Basis</p>
        <p className="stat-value mt-1 text-text-primary">
          {formatCurrency(portfolio.totalCostBasis)}
        </p>
      </div>
      <div className="card-base px-4 py-3">
        <p className="stat-label">Total P&L</p>
        <p className={`stat-value mt-1 ${isPositive ? "text-accent glow-green" : "text-accent-red glow-red"}`}>
          {isPositive ? "+" : ""}{formatCurrency(portfolio.totalGainLoss)}
        </p>
      </div>
      <div className="card-base px-4 py-3">
        <p className="stat-label">Return</p>
        <p className={`stat-value mt-1 ${isPositive ? "text-accent glow-green" : "text-accent-red glow-red"}`}>
          {isPositive ? "+" : ""}{portfolio.totalGainLossPercent.toFixed(2)}%
        </p>
      </div>
    </div>
  );
}
