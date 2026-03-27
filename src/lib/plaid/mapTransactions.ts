import type { Transaction as PlaidTransaction } from "plaid";
import { Category, type CategorizedTransaction, type CategorySummary } from "@/types/category";
import { classifyTransactions } from "@/lib/classify/huggingface";

export async function mapPlaidTransactions(
  plaidTransactions: readonly PlaidTransaction[]
): Promise<readonly CategorizedTransaction[]> {
  // Use merchantName when available, fall back to transaction name
  const classificationNames = plaidTransactions.map(
    (txn) => txn.merchant_name ?? txn.name
  );

  const categoryMap = await classifyTransactions(classificationNames);

  return plaidTransactions.map((txn) => {
    const lookupName = txn.merchant_name ?? txn.name;
    return {
      id: txn.transaction_id,
      name: txn.name,
      merchantName: txn.merchant_name ?? null,
      amount: txn.amount,
      date: txn.date,
      category: categoryMap.get(lookupName) ?? Category.Uncategorized,
      accountId: txn.account_id,
    };
  });
}

export function groupByCategory(
  transactions: readonly CategorizedTransaction[]
): readonly CategorySummary[] {
  const groups = new Map<Category, CategorizedTransaction[]>();

  // Initialize all categories (even empty ones)
  for (const cat of Object.values(Category)) {
    groups.set(cat, []);
  }

  for (const txn of transactions) {
    const existing = groups.get(txn.category) ?? [];
    groups.set(txn.category, [...existing, txn]);
  }

  return Array.from(groups.entries())
    .map(([category, txns]) => ({
      category,
      total: txns.reduce((sum, t) => sum + Math.abs(t.amount), 0),
      transactions: txns,
    }))
    .sort((a, b) => b.total - a.total);
}
