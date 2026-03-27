"use client";

import { useState, useCallback } from "react";
import type { AccountsResponse } from "@/types/account";

type AccountsState = {
  readonly data: AccountsResponse | null;
  readonly isLoading: boolean;
  readonly error: string | null;
};

export function useAccounts() {
  const [state, setState] = useState<AccountsState>({
    data: null,
    isLoading: false,
    error: null,
  });

  const fetchAccounts = useCallback(async (): Promise<boolean> => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));
    try {
      const response = await fetch("/api/plaid/accounts");
      const json = await response.json();
      if (!json.success) {
        setState((prev) => ({
          ...prev,
          isLoading: false,
          error: json.error ?? "Failed to fetch accounts",
        }));
        return false;
      }
      setState({ data: json.data, isLoading: false, error: null });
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

  return { ...state, fetchAccounts };
}
