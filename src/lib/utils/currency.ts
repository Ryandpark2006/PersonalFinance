export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export function sumAmounts(
  amounts: readonly number[]
): number {
  return amounts.reduce((sum, amount) => sum + amount, 0);
}
