"use client";

import { useState, useCallback } from "react";
import type { ExperienceMode } from "@/types/experience";
import { useTransactions } from "@/lib/hooks/useTransactions";
import { useAccounts } from "@/lib/hooks/useAccounts";
import { useInvestments } from "@/lib/hooks/useInvestments";
import { usePersistedState } from "@/lib/hooks/usePersistedState";
import { Sidebar, type ViewType } from "@/components/sidebar/Sidebar";
import { SpendingView } from "./SpendingView";
import { InvestmentView } from "./InvestmentView";
import { BeginnerSpendingView } from "./beginner/BeginnerSpendingView";
import { BeginnerInvestmentView } from "./beginner/BeginnerInvestmentView";
import { PlaidLinkButton } from "@/components/plaid/PlaidLinkButton";
import { Spinner } from "@/components/ui/Spinner";

export function DashboardShell() {
  const [activeView, setActiveView] = useState<ViewType>("spending");
  const [isConnected, setIsConnected] = useState(false);
  const [isInitializing, setIsInitializing] = useState(false);
  const [selectedAccountId, setSelectedAccountId] = useState<string | null>(null);
  const [experienceMode, setExperienceMode] = usePersistedState<ExperienceMode>(
    "experience-mode",
    "expert"
  );

  const {
    data: transactionsData,
    isLoading: txnLoading,
    error: txnError,
    fetchTransactions,
  } = useTransactions();

  const {
    data: accountsData,
    isLoading: acctLoading,
    fetchAccounts,
  } = useAccounts();

  const {
    data: investmentsData,
    isLoading: invLoading,
    fetchInvestments,
  } = useInvestments();

  const handleAccountConnected = useCallback(async () => {
    setIsConnected(true);
    setIsInitializing(true);

    // Poll until we get at least accounts data. Transactions or investments
    // may not be available depending on what type of account was connected.
    const delays = [0, 2000, 3000, 5000, 5000];
    for (const delay of delays) {
      if (delay > 0) {
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
      const [acctSuccess, txnSuccess] = await Promise.all([
        fetchAccounts(),
        fetchTransactions(),
        fetchInvestments(),
      ]);
      // Stop polling once we have accounts + at least one data source
      if (acctSuccess && txnSuccess) break;
      if (acctSuccess) break; // accounts loaded — txns/investments may just not exist
    }
    setIsInitializing(false);
  }, [fetchAccounts, fetchTransactions, fetchInvestments]);

  const isLoading = txnLoading || acctLoading || invLoading || isInitializing;

  // Not connected state
  if (!isConnected && !transactionsData && !accountsData && !investmentsData) {
    return (
      <div className="h-screen flex flex-col items-center justify-center gap-6 bg-background">
        <div className="text-center">
          <p className="section-title mb-2">Personal Finance Terminal</p>
          <p className="text-3xl font-bold font-mono text-text-primary tracking-tight mb-1">
            DASHBOARD
          </p>
          <p className="text-[10px] text-text-muted max-w-xs">
            Connect your bank accounts and investment accounts to start tracking
          </p>
        </div>
        <PlaidLinkButton onSuccess={handleAccountConnected} />
      </div>
    );
  }

  if (isLoading && !transactionsData && !accountsData && !investmentsData) {
    return (
      <div className="h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <Spinner className="mb-3" />
          <p className="text-[10px] font-mono text-text-muted uppercase tracking-wider">
            {isInitializing ? "Syncing with bank..." : "Loading data..."}
          </p>
          {isInitializing && (
            <p className="text-[9px] font-mono text-text-muted/60 mt-1">
              This may take a few seconds
            </p>
          )}
        </div>
      </div>
    );
  }

  const isExpert = experienceMode === "expert";

  return (
    <div className="h-screen flex bg-background">
      {/* Main Area */}
      <div className="flex-1 p-3 min-w-0">
        {activeView === "spending" && transactionsData && (
          isExpert
            ? <SpendingView data={transactionsData} selectedAccountId={selectedAccountId} />
            : <BeginnerSpendingView data={transactionsData} selectedAccountId={selectedAccountId} />
        )}

        {activeView === "spending" && !transactionsData && (
          <div className="h-full flex flex-col items-center justify-center gap-3">
            {txnLoading ? (
              <>
                <Spinner />
                <p className="text-[10px] font-mono text-text-muted uppercase tracking-wider">
                  Loading transactions...
                </p>
              </>
            ) : (
              <>
                <p className="text-sm text-text-muted">
                  No spending data yet
                </p>
                <p className="text-[10px] text-text-muted/60 max-w-xs text-center">
                  Connect a bank account (checking or savings) to see your spending
                </p>
                <button
                  onClick={() => {
                    fetchAccounts();
                    fetchTransactions();
                  }}
                  className="text-[10px] font-mono text-accent-cyan hover:text-accent-cyan/80 uppercase tracking-wider border border-accent-cyan/30 px-3 py-1.5 rounded-sm transition-colors"
                >
                  Retry
                </button>
              </>
            )}
          </div>
        )}

        {activeView === "investments" && investmentsData && (
          isExpert
            ? <InvestmentView portfolio={investmentsData.portfolio} selectedAccountId={selectedAccountId} />
            : <BeginnerInvestmentView portfolio={investmentsData.portfolio} selectedAccountId={selectedAccountId} />
        )}

        {activeView === "investments" && !investmentsData && (
          <div className="h-full flex flex-col items-center justify-center gap-3">
            <p className="text-sm text-text-muted">
              {invLoading ? "Loading investments..." : "No investment data yet"}
            </p>
            {!invLoading && (
              <p className="text-[10px] text-text-muted/60 max-w-xs text-center">
                Connect an investment account (e.g., Fidelity, Robinhood) to see your portfolio
              </p>
            )}
          </div>
        )}
      </div>

      {/* Sidebar - RIGHT side */}
      <div className="w-60 flex-shrink-0">
        <Sidebar
          accounts={accountsData?.accounts ?? []}
          netWorth={accountsData?.netWorth ?? 0}
          activeView={activeView}
          onViewChange={setActiveView}
          onAccountConnected={handleAccountConnected}
          selectedAccountId={selectedAccountId}
          onAccountSelect={setSelectedAccountId}
          experienceMode={experienceMode}
          onModeChange={setExperienceMode}
          hasTransactions={transactionsData !== null}
          hasInvestments={investmentsData !== null}
        />
      </div>
    </div>
  );
}
