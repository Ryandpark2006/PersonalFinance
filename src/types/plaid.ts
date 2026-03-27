import type { CategorySummary } from "./category";

export type CreateLinkTokenResponse = {
  readonly linkToken: string;
};

export type ExchangeTokenRequest = {
  readonly publicToken: string;
};

export type TransactionsResponse = {
  readonly categories: readonly CategorySummary[];
  readonly totalSpent: number;
};

export type { AccountsResponse, InvestmentsResponse } from "./account";
