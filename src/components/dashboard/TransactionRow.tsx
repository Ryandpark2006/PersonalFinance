import type { CategorizedTransaction } from "@/types/category";
import { formatCurrency } from "@/lib/utils/currency";
import { formatDate } from "@/lib/utils/date";

type TransactionRowProps = {
  readonly transaction: CategorizedTransaction;
};

export function TransactionRow({ transaction }: TransactionRowProps) {
  const isPositive = transaction.amount < 0;
  const displayAmount = Math.abs(transaction.amount);

  return (
    <div className="flex items-center justify-between py-1.5 px-3 hover:bg-surface-hover transition-colors">
      <div className="flex items-center gap-2 min-w-0 flex-1">
        <span className="text-[10px] font-mono text-text-muted w-10 flex-shrink-0">
          {formatDate(transaction.date)}
        </span>
        <span className="text-[11px] text-text-primary truncate">
          {transaction.merchantName ?? transaction.name}
        </span>
      </div>
      <span
        className={`text-[11px] font-mono font-medium ml-2 flex-shrink-0 ${
          isPositive ? "text-accent" : "text-accent-red"
        }`}
      >
        {isPositive ? "+" : "-"}{formatCurrency(displayAmount)}
      </span>
    </div>
  );
}
