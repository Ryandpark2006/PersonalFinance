export type ThemeName = "terminal-dark" | "midnight-blue" | "light" | "cyberpunk";

export type ThemeConfig = {
  readonly name: ThemeName;
  readonly label: string;
  readonly preview: string; // representative color for the swatch
};

export const THEMES: readonly ThemeConfig[] = [
  { name: "terminal-dark", label: "Terminal", preview: "#22C55E" },
  { name: "midnight-blue", label: "Midnight", preview: "#38BDF8" },
  { name: "light", label: "Light", preview: "#16A34A" },
  { name: "cyberpunk", label: "Cyber", preview: "#FF2E63" },
];

/** Raw hex palettes for Recharts and inline styles (CSS vars don't work in SVG) */
export const THEME_PALETTES: Record<ThemeName, ThemePalette> = {
  "terminal-dark": {
    background: "#06080D",
    surface: "#0C1017",
    surfaceAlt: "#111820",
    surfaceHover: "#161E2A",
    border: "#1A2332",
    borderLight: "#243044",
    textPrimary: "#F1F5F9",
    textSecondary: "#94A3B8",
    textMuted: "#64748B",
    accent: "#22C55E",
    accentDim: "#166534",
    accentRed: "#EF4444",
    accentRedDim: "#991B1B",
    accentBlue: "#3B82F6",
    accentOrange: "#F59E0B",
    accentPurple: "#A855F7",
    accentCyan: "#06B6D4",
    accentPink: "#EC4899",
  },
  "midnight-blue": {
    background: "#0B1426",
    surface: "#111D33",
    surfaceAlt: "#162440",
    surfaceHover: "#1C2D4D",
    border: "#1E3A5F",
    borderLight: "#2A4A73",
    textPrimary: "#E2E8F0",
    textSecondary: "#94A3B8",
    textMuted: "#64748B",
    accent: "#38BDF8",
    accentDim: "#0369A1",
    accentRed: "#F87171",
    accentRedDim: "#991B1B",
    accentBlue: "#60A5FA",
    accentOrange: "#FBBF24",
    accentPurple: "#C084FC",
    accentCyan: "#22D3EE",
    accentPink: "#F472B6",
  },
  light: {
    background: "#F8FAFC",
    surface: "#FFFFFF",
    surfaceAlt: "#F1F5F9",
    surfaceHover: "#E2E8F0",
    border: "#CBD5E1",
    borderLight: "#E2E8F0",
    textPrimary: "#0F172A",
    textSecondary: "#475569",
    textMuted: "#94A3B8",
    accent: "#16A34A",
    accentDim: "#BBF7D0",
    accentRed: "#DC2626",
    accentRedDim: "#FEE2E2",
    accentBlue: "#2563EB",
    accentOrange: "#D97706",
    accentPurple: "#7C3AED",
    accentCyan: "#0891B2",
    accentPink: "#DB2777",
  },
  cyberpunk: {
    background: "#0A0A0F",
    surface: "#12121A",
    surfaceAlt: "#1A1A25",
    surfaceHover: "#222230",
    border: "#2A2A3A",
    borderLight: "#3A3A4F",
    textPrimary: "#F0F0F0",
    textSecondary: "#A0A0B0",
    textMuted: "#606070",
    accent: "#00FF87",
    accentDim: "#004D29",
    accentRed: "#FF2E63",
    accentRedDim: "#7A1630",
    accentBlue: "#00D4FF",
    accentOrange: "#FFE600",
    accentPurple: "#BF00FF",
    accentCyan: "#00FFFF",
    accentPink: "#FF6EC7",
  },
};

export type ThemePalette = {
  readonly background: string;
  readonly surface: string;
  readonly surfaceAlt: string;
  readonly surfaceHover: string;
  readonly border: string;
  readonly borderLight: string;
  readonly textPrimary: string;
  readonly textSecondary: string;
  readonly textMuted: string;
  readonly accent: string;
  readonly accentDim: string;
  readonly accentRed: string;
  readonly accentRedDim: string;
  readonly accentBlue: string;
  readonly accentOrange: string;
  readonly accentPurple: string;
  readonly accentCyan: string;
  readonly accentPink: string;
};
