import type { CategorizedTransaction } from "@/types/category";

export function filterTransactions(
  transactions: readonly CategorizedTransaction[],
  query: string
): readonly CategorizedTransaction[] {
  if (!query.trim()) {
    return transactions;
  }

  const lowerQuery = query.toLowerCase().trim();

  return transactions.filter((txn) => {
    const nameMatch = txn.name.toLowerCase().includes(lowerQuery);
    const merchantMatch = txn.merchantName?.toLowerCase().includes(lowerQuery) ?? false;
    const categoryMatch = txn.category.toLowerCase().includes(lowerQuery);
    const amountMatch = formatAmountForSearch(txn.amount).includes(lowerQuery);

    return nameMatch || merchantMatch || categoryMatch || amountMatch;
  });
}

function formatAmountForSearch(amount: number): string {
  return Math.abs(amount).toFixed(2);
}
