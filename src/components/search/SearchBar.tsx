"use client";

import { Search } from "lucide-react";

type SearchBarProps = {
  readonly value: string;
  readonly onChange: (value: string) => void;
};

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="relative">
      <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-text-muted" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search transactions..."
        className="w-full bg-surface border border-border rounded-md py-1.5 pl-7 pr-3 text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-border-light transition-colors font-mono"
      />
    </div>
  );
}
