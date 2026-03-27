"use client";

import { THEMES } from "@/types/theme";
import { useTheme } from "@/lib/hooks/useTheme";

export function ThemePicker() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex items-center gap-1.5">
      {THEMES.map((t) => (
        <button
          key={t.name}
          onClick={() => setTheme(t.name)}
          title={t.label}
          className={`w-4 h-4 rounded-full transition-all ${
            theme === t.name
              ? "ring-2 ring-text-primary ring-offset-1 ring-offset-surface scale-110"
              : "opacity-60 hover:opacity-100"
          }`}
          style={{ backgroundColor: t.preview }}
        />
      ))}
    </div>
  );
}
