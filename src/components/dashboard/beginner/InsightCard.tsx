"use client";

import type { LucideIcon } from "lucide-react";

type InsightCardProps = {
  readonly icon: LucideIcon;
  readonly title: string;
  readonly value: string;
  readonly subtitle?: string;
  readonly color?: "green" | "red" | "blue" | "orange" | "cyan";
};

const COLOR_MAP: Record<string, string> = {
  green: "text-accent",
  red: "text-accent-red",
  blue: "text-accent-blue",
  orange: "text-accent-orange",
  cyan: "text-accent-cyan",
};

export function InsightCard({ icon: Icon, title, value, subtitle, color = "cyan" }: InsightCardProps) {
  return (
    <div className="card-base p-3 flex flex-col gap-1">
      <div className="flex items-center gap-2">
        <Icon className={`w-4 h-4 ${COLOR_MAP[color] ?? "text-accent-cyan"}`} />
        <span className="text-[10px] uppercase tracking-wider text-text-muted">{title}</span>
      </div>
      <p className={`text-lg font-bold font-mono ${COLOR_MAP[color] ?? "text-text-primary"}`}>
        {value}
      </p>
      {subtitle && (
        <p className="text-[10px] text-text-secondary">{subtitle}</p>
      )}
    </div>
  );
}
