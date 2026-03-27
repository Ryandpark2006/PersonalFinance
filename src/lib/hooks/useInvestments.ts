"use client";

import { useState, useCallback } from "react";
import type { InvestmentsResponse } from "@/types/account";

type InvestmentsState = {
  readonly data: InvestmentsResponse | null;
  readonly isLoading: boolean;
  readonly error: string | null;
};

export function useInvestments() {
  const [state, setState] = useState<InvestmentsState>({
    data: null,
    isLoading: false,
    error: null,
  });

  const fetchInvestments = useCallback(async () => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));
    try {
      const response = await fetch("/api/plaid/investments");
      const json = await response.json();
      if (!json.success) {
        setState((prev) => ({
          ...prev,
          isLoading: false,
          error: json.error ?? "Failed to fetch investments",
        }));
        return;
      }
      setState({ data: json.data, isLoading: false, error: null });
    } catch (err) {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: err instanceof Error ? err.message : "Unknown error",
      }));
    }
  }, []);

  return { ...state, fetchInvestments };
}
