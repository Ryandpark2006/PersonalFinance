import { type LucideIcon } from "lucide-react";

type StatCardProps = {
  readonly label: string;
  readonly value: string;
  readonly subtitle?: string;
  readonly icon: LucideIcon;
  readonly color: "green" | "red" | "blue" | "orange" | "purple" | "cyan";
};

const COLOR_MAP = {
  green: { text: "text-accent glow-green", iconBg: "bg-accent/10", icon: "text-accent" },
  red: { text: "text-accent-red glow-red", iconBg: "bg-accent-red/10", icon: "text-accent-red" },
  blue: { text: "text-accent-blue", iconBg: "bg-accent-blue/10", icon: "text-accent-blue" },
  orange: { text: "text-accent-orange", iconBg: "bg-accent-orange/10", icon: "text-accent-orange" },
  purple: { text: "text-accent-purple", iconBg: "bg-accent-purple/10", icon: "text-accent-purple" },
  cyan: { text: "text-accent-cyan glow-cyan", iconBg: "bg-accent-cyan/10", icon: "text-accent-cyan" },
} as const;

export function StatCard({ label, value, subtitle, icon: Icon, color }: StatCardProps) {
  const colors = COLOR_MAP[color];

  return (
    <div className="card-base px-3 py-2.5 flex items-start justify-between">
      <div className="min-w-0">
        <p className="stat-label">{label}</p>
        <p className={`text-lg font-bold tracking-tight font-mono mt-0.5 ${colors.text}`}>
          {value}
        </p>
        {subtitle && (
          <p className="text-[9px] text-text-muted mt-0.5">{subtitle}</p>
        )}
      </div>
      <div className={`${colors.iconBg} p-1.5 rounded-sm flex-shrink-0`}>
        <Icon className={`w-3 h-3 ${colors.icon}`} />
      </div>
    </div>
  );
}
