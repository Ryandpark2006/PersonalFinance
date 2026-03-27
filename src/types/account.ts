export type AccountType = "checking" | "savings" | "investment" | "credit" | "other";

export type Account = {
  readonly id: string;
  readonly name: string;
  readonly officialName: string | null;
  readonly type: AccountType;
  readonly subtype: string | null;
  readonly balanceCurrent: number | null;
  readonly balanceAvailable: number | null;
  readonly mask: string | null;
  readonly institutionName: string;
};

export type InvestmentHolding = {
  readonly id: string;
  readonly accountId: string;
  readonly securityId: string;
  readonly ticker: string | null;
  readonly name: string;
  readonly type: string;
  readonly quantity: number;
  readonly price: number;
  readonly value: number;
  readonly costBasis: number | null;
  readonly gainLoss: number | null;
  readonly gainLossPercent: number | null;
};

export type PortfolioSummary = {
  readonly totalValue: number;
  readonly totalCostBasis: number;
  readonly totalGainLoss: number;
  readonly totalGainLossPercent: number;
  readonly holdings: readonly InvestmentHolding[];
};

export type AccountsResponse = {
  readonly accounts: readonly Account[];
  readonly netWorth: number;
};

export type InvestmentsResponse = {
  readonly portfolio: PortfolioSummary;
};
