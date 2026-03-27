import { formatCurrency } from "@/lib/utils/currency";

type NetWorthProps = {
  readonly value: number;
};

export function NetWorth({ value }: NetWorthProps) {
  const isPositive = value >= 0;

  return (
    <div className="px-3 py-4 border-b border-border">
      <p className="section-title mb-1">Net Worth</p>
      <p className={`text-2xl font-bold font-mono tracking-tight ${
        isPositive ? "text-accent glow-green" : "text-accent-red glow-red"
      }`}>
        {formatCurrency(value)}
      </p>
    </div>
  );
}
