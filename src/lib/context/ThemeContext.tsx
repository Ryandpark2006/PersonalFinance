"use client";

import { createContext, useEffect, type ReactNode } from "react";
import type { ThemeName, ThemePalette } from "@/types/theme";
import { THEME_PALETTES } from "@/types/theme";
import { usePersistedState } from "@/lib/hooks/usePersistedState";

type ThemeContextValue = {
  readonly theme: ThemeName;
  readonly setTheme: (theme: ThemeName) => void;
  readonly palette: ThemePalette;
};

export const ThemeContext = createContext<ThemeContextValue | null>(null);

type ThemeProviderProps = {
  readonly children: ReactNode;
};

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setTheme] = usePersistedState<ThemeName>(
    "finance-theme",
    "terminal-dark"
  );

  // Sync data-theme attribute on <html>
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const palette = THEME_PALETTES[theme];

  return (
    <ThemeContext.Provider value={{ theme, setTheme, palette }}>
      {children}
    </ThemeContext.Provider>
  );
}
