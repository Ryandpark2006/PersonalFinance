import type { CategorizedTransaction } from "@/types/category";
import type { Account, InvestmentHolding } from "@/types/account";

type StoreState = {
  readonly accessTokens: readonly string[];
  readonly cachedTransactions: readonly CategorizedTransaction[];
  readonly accounts: readonly Account[];
  readonly holdings: readonly InvestmentHolding[];
  readonly lastFetched: string | null;
};

let state: StoreState = {
  accessTokens: [],
  cachedTransactions: [],
  accounts: [],
  holdings: [],
  lastFetched: null,
};

export function getState(): StoreState {
  return state;
}

export function addAccessToken(token: string): StoreState {
  state = {
    ...state,
    accessTokens: [...state.accessTokens, token],
  };
  return state;
}

export function setTransactions(
  txns: readonly CategorizedTransaction[]
): StoreState {
  state = {
    ...state,
    cachedTransactions: txns,
    lastFetched: new Date().toISOString(),
  };
  return state;
}

export function setAccounts(accounts: readonly Account[]): StoreState {
  state = { ...state, accounts };
  return state;
}

export function setHoldings(holdings: readonly InvestmentHolding[]): StoreState {
  state = { ...state, holdings };
  return state;
}

export function clearStore(): StoreState {
  state = {
    accessTokens: [],
    cachedTransactions: [],
    accounts: [],
    holdings: [],
    lastFetched: null,
  };
  return state;
}
