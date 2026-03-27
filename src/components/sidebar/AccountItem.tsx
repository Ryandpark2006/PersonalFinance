import type { Account } from "@/types/account";
import { formatCurrency } from "@/lib/utils/currency";

type AccountItemProps = {
  readonly account: Account;
  readonly isSelected?: boolean;
  readonly onClick?: () => void;
};

const TYPE_INDICATORS: Record<string, { label: string; color: string }> = {
  checking: { label: "CHK", color: "text-accent-blue" },
  savings: { label: "SAV", color: "text-accent" },
  investment: { label: "INV", color: "text-accent-purple" },
  credit: { label: "CRD", color: "text-accent-orange" },
  other: { label: "OTH", color: "text-text-muted" },
};

export function AccountItem({ account, isSelected, onClick }: AccountItemProps) {
  const indicator = TYPE_INDICATORS[account.type] ?? TYPE_INDICATORS.other;
  const balance = account.balanceCurrent ?? 0;

  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center justify-between py-1.5 px-2 rounded-sm transition-colors ${
        isSelected
          ? "bg-surface-hover border border-border-light"
          : "hover:bg-surface-hover border border-transparent"
      }`}
    >
      <div className="flex items-center gap-2 min-w-0">
        <span className={`text-[9px] font-mono font-semibold ${indicator.color} w-6`}>
          {indicator.label}
        </span>
        <span className="text-[11px] text-text-secondary truncate">
          {account.name}
          {account.mask && (
            <span className="text-text-muted ml-1">...{account.mask}</span>
          )}
        </span>
      </div>
      <span className={`text-[11px] font-mono font-medium flex-shrink-0 ${
        account.type === "credit" ? "text-accent-red" : "text-text-primary"
      }`}>
        {account.type === "credit" ? "-" : ""}{formatCurrency(Math.abs(balance))}
      </span>
    </button>
  );
}
