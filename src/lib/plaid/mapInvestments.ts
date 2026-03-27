import type { Holding, Security } from "plaid";
import type { InvestmentHolding, PortfolioSummary } from "@/types/account";

export function mapPlaidHoldings(
  holdings: readonly Holding[],
  securities: readonly Security[]
): readonly InvestmentHolding[] {
  const securityMap = new Map(
    securities.map((s) => [s.security_id, s])
  );

  return holdings.map((h) => {
    const security = securityMap.get(h.security_id);
    const value = h.quantity * (h.institution_price ?? 0);
    const costBasis = h.cost_basis ?? null;
    const gainLoss = costBasis !== null ? value - costBasis : null;
    const gainLossPercent =
      costBasis !== null && costBasis > 0
        ? ((value - costBasis) / costBasis) * 100
        : null;

    return {
      id: h.security_id,
      accountId: h.account_id,
      securityId: h.security_id,
      ticker: security?.ticker_symbol ?? null,
      name: security?.name ?? "Unknown",
      type: security?.type ?? "unknown",
      quantity: h.quantity,
      price: h.institution_price ?? 0,
      value,
      costBasis,
      gainLoss,
      gainLossPercent,
    };
  });
}

export function buildPortfolioSummary(
  holdings: readonly InvestmentHolding[]
): PortfolioSummary {
  const totalValue = holdings.reduce((sum, h) => sum + h.value, 0);
  const totalCostBasis = holdings.reduce(
    (sum, h) => sum + (h.costBasis ?? h.value),
    0
  );
  const totalGainLoss = totalValue - totalCostBasis;
  const totalGainLossPercent =
    totalCostBasis > 0 ? (totalGainLoss / totalCostBasis) * 100 : 0;

  return {
    totalValue,
    totalCostBasis,
    totalGainLoss,
    totalGainLossPercent,
    holdings,
  };
}
