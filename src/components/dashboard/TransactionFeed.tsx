"use client";

import type { CategorizedTransaction } from "@/types/category";
import { TransactionRow } from "./TransactionRow";

type TransactionFeedProps = {
  readonly transactions: readonly CategorizedTransaction[];
};

export function TransactionFeed({ transactions }: TransactionFeedProps) {
  const sorted = [...transactions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const display = sorted.slice(0, 50);

  return (
    <div className="overflow-y-auto scroll-thin h-full">
      {display.length === 0 ? (
        <div className="flex items-center justify-center h-full">
          <span className="text-[10px] text-text-muted">No transactions</span>
        </div>
      ) : (
        <div>
          {display.map((txn) => (
            <TransactionRow key={txn.id} transaction={txn} />
          ))}
        </div>
      )}
    </div>
  );
}
