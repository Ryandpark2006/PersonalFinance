"use client";

import { useState, useCallback } from "react";
import type { TransactionsResponse } from "@/types/plaid";

type TransactionsState = {
  readonly data: TransactionsResponse | null;
  readonly isLoading: boolean;
  readonly error: string | null;
};

const INITIAL_STATE: TransactionsState = {
  data: null,
  isLoading: false,
  error: null,
};

export function useTransactions() {
  const [state, setState] = useState<TransactionsState>(INITIAL_STATE);

  const fetchTransactions = useCallback(async (): Promise<boolean> => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    try {
      const response = await fetch("/api/plaid/transactions");
      const json = await response.json();

      if (!json.success) {
        setState((prev) => ({
          ...prev,
          isLoading: false,
          error: json.error ?? "Failed to fetch transactions",
        }));
        return false;
      }

      setState({
        data: json.data,
        isLoading: false,
        error: null,
      });
      return true;
    } catch (err) {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: err instanceof Error ? err.message : "Unknown error",
      }));
      return false;
    }
  }, []);

  return { ...state, fetchTransactions };
}
