"use client";

import type { ExperienceMode } from "@/types/experience";
import { Sparkles, Terminal } from "lucide-react";

type ModeToggleProps = {
  readonly mode: ExperienceMode;
  readonly onChange: (mode: ExperienceMode) => void;
};

export function ModeToggle({ mode, onChange }: ModeToggleProps) {
  return (
    <div className="flex bg-surface-alt rounded-sm p-0.5">
      <button
        onClick={() => onChange("beginner")}
        className={`flex-1 flex items-center justify-center gap-1.5 px-2 py-1 rounded-sm text-[10px] font-mono transition-colors ${
          mode === "beginner"
            ? "bg-surface-hover text-text-primary"
            : "text-text-muted hover:text-text-secondary"
        }`}
      >
        <Sparkles className="w-3 h-3" />
        Simple
      </button>
      <button
        onClick={() => onChange("expert")}
        className={`flex-1 flex items-center justify-center gap-1.5 px-2 py-1 rounded-sm text-[10px] font-mono transition-colors ${
          mode === "expert"
            ? "bg-surface-hover text-text-primary"
            : "text-text-muted hover:text-text-secondary"
        }`}
      >
        <Terminal className="w-3 h-3" />
        Expert
      </button>
    </div>
  );
}
