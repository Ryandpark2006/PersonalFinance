"use client";

import type { Account } from "@/types/account";
import type { ExperienceMode } from "@/types/experience";
import { NetWorth } from "./NetWorth";
import { AccountItem } from "./AccountItem";
import { ModeToggle } from "./ModeToggle";
import { ThemePicker } from "./ThemePicker";
import { PlaidLinkButton } from "@/components/plaid/PlaidLinkButton";
import { TrendingDown, BarChart3 } from "lucide-react";

export type ViewType = "spending" | "investments";

type SidebarProps = {
  readonly accounts: readonly Account[];
  readonly netWorth: number;
  readonly activeView: ViewType;
  readonly onViewChange: (view: ViewType) => void;
  readonly onAccountConnected: () => void;
  readonly selectedAccountId: string | null;
  readonly onAccountSelect: (accountId: string | null) => void;
  readonly experienceMode: ExperienceMode;
  readonly onModeChange: (mode: ExperienceMode) => void;
  readonly hasTransactions: boolean;
  readonly hasInvestments: boolean;
};

export function Sidebar({
  accounts,
  netWorth,
  activeView,
  onViewChange,
  onAccountConnected,
  selectedAccountId,
  onAccountSelect,
  experienceMode,
  onModeChange,
  hasTransactions,
  hasInvestments,
}: SidebarProps) {
  const bankAccounts = accounts.filter(
    (a) => a.type === "checking" || a.type === "savings" || a.type === "credit"
  );
  const investmentAccounts = accounts.filter((a) => a.type === "investment");

  const handleAccountClick = (accountId: string, type: "bank" | "investment") => {
    if (selectedAccountId === accountId) {
      onAccountSelect(null);
    } else {
      onAccountSelect(accountId);
      onViewChange(type === "investment" ? "investments" : "spending");
    }
  };

  return (
    <div className="h-full flex flex-col bg-surface border-l border-border">
      {/* Net Worth */}
      <NetWorth value={netWorth} />

      {/* Mode Toggle */}
      <div className="px-3 pt-2 pb-1">
        <ModeToggle mode={experienceMode} onChange={onModeChange} />
      </div>

      {/* Accounts */}
      <div className="flex-1 overflow-y-auto scroll-thin">
        {bankAccounts.length > 0 && (
          <div className="px-3 pt-3 pb-1">
            <div className="flex items-center justify-between mb-2">
              <p className="section-title">Accounts</p>
              {selectedAccountId && bankAccounts.some((a) => a.id === selectedAccountId) && (
                <button
                  onClick={() => onAccountSelect(null)}
                  className="text-[8px] font-mono text-accent-cyan hover:text-accent-cyan/80 uppercase tracking-wider transition-colors"
                >
                  Show All
                </button>
              )}
            </div>
            <div className="space-y-0.5">
              {bankAccounts.map((acct) => (
                <AccountItem
                  key={acct.id}
                  account={acct}
                  isSelected={selectedAccountId === acct.id}
                  onClick={() => handleAccountClick(acct.id, "bank")}
                />
              ))}
            </div>
          </div>
        )}

        {investmentAccounts.length > 0 && (
          <div className="px-3 pt-3 pb-1">
            <div className="flex items-center justify-between mb-2">
              <p className="section-title">Investments</p>
              {selectedAccountId && investmentAccounts.some((a) => a.id === selectedAccountId) && (
                <button
                  onClick={() => onAccountSelect(null)}
                  className="text-[8px] font-mono text-accent-cyan hover:text-accent-cyan/80 uppercase tracking-wider transition-colors"
                >
                  Show All
                </button>
              )}
            </div>
            <div className="space-y-0.5">
              {investmentAccounts.map((acct) => (
                <AccountItem
                  key={acct.id}
                  account={acct}
                  isSelected={selectedAccountId === acct.id}
                  onClick={() => handleAccountClick(acct.id, "investment")}
                />
              ))}
            </div>
          </div>
        )}

        {accounts.length === 0 && (
          <div className="px-3 py-6 text-center">
            <p className="text-[10px] text-text-muted">No accounts connected</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="border-t border-border px-3 py-2">
        <div className="flex items-center justify-between mb-2">
          <p className="section-title">Views</p>
          <ThemePicker />
        </div>
        <div className="space-y-0.5">
          <button
            onClick={() => { onViewChange("spending"); onAccountSelect(null); }}
            disabled={!hasTransactions}
            className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-sm text-[11px] transition-colors ${
              !hasTransactions
                ? "text-text-muted/40 cursor-not-allowed"
                : activeView === "spending"
                ? "bg-surface-hover text-text-primary"
                : "text-text-secondary hover:bg-surface-hover hover:text-text-primary"
            }`}
          >
            <TrendingDown className="w-3 h-3" />
            Spending
            {!hasTransactions && (
              <span className="text-[7px] font-mono text-text-muted/40 ml-auto">N/A</span>
            )}
          </button>
          <button
            onClick={() => onViewChange("investments")}
            disabled={!hasInvestments}
            className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-sm text-[11px] transition-colors ${
              !hasInvestments
                ? "text-text-muted/40 cursor-not-allowed"
                : activeView === "investments"
                ? "bg-surface-hover text-text-primary"
                : "text-text-secondary hover:bg-surface-hover hover:text-text-primary"
            }`}
          >
            <BarChart3 className="w-3 h-3" />
            Investments
            {!hasInvestments && (
              <span className="text-[7px] font-mono text-text-muted/40 ml-auto">N/A</span>
            )}
          </button>
        </div>
      </div>

      {/* Connect */}
      <div className="border-t border-border p-3">
        <PlaidLinkButton onSuccess={onAccountConnected} />
      </div>
    </div>
  );
}
