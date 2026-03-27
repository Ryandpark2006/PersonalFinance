"use client";

import { useState, useCallback, useEffect } from "react";
import { usePlaidLink } from "react-plaid-link";
import { Plus } from "lucide-react";

type PlaidLinkButtonProps = {
  readonly onSuccess: () => void;
};

export function PlaidLinkButton({ onSuccess }: PlaidLinkButtonProps) {
  const [linkToken, setLinkToken] = useState<string | null>(null);
  const [isExchanging, setIsExchanging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function createLinkToken() {
      try {
        const response = await fetch("/api/plaid/create-link-token", {
          method: "POST",
        });
        const json = await response.json();
        if (json.success) {
          setLinkToken(json.data.linkToken);
        } else {
          setError(json.error ?? "Failed to initialize");
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to initialize");
      }
    }
    createLinkToken();
  }, []);

  const handlePlaidSuccess = useCallback(
    async (publicToken: string) => {
      setIsExchanging(true);
      setError(null);
      try {
        const response = await fetch("/api/plaid/exchange-token", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ publicToken }),
        });
        const json = await response.json();
        if (json.success) {
          onSuccess();
        } else {
          setError(json.error ?? "Failed to connect");
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to connect");
      } finally {
        setIsExchanging(false);
      }
    },
    [onSuccess]
  );

  const { open, ready } = usePlaidLink({
    token: linkToken,
    onSuccess: handlePlaidSuccess,
  });

  return (
    <div>
      <button
        onClick={() => open()}
        disabled={!ready || isExchanging}
        className="w-full flex items-center justify-center gap-1.5 bg-surface-hover hover:bg-border text-text-secondary hover:text-text-primary font-mono text-[10px] uppercase tracking-wider px-3 py-2 rounded-sm transition-colors disabled:opacity-40 disabled:cursor-not-allowed border border-border"
      >
        <Plus className="w-3 h-3" />
        {isExchanging ? "Connecting..." : "Connect Account"}
      </button>
      {error && (
        <p className="text-accent-red text-[9px] mt-1 truncate">{error}</p>
      )}
    </div>
  );
}
