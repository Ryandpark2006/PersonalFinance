"use client";

import { useState } from "react";

type ThresholdControlProps = {
  readonly highValue: number | null;
  readonly onHighChange: (value: number | null) => void;
};

export function ThresholdControl({ highValue, onHighChange }: ThresholdControlProps) {
  const [inputValue, setInputValue] = useState(
    highValue !== null ? highValue.toString() : ""
  );

  const handleSubmit = () => {
    const num = parseFloat(inputValue);
    if (!isNaN(num) && num > 0) {
      onHighChange(num);
    } else if (inputValue === "") {
      onHighChange(null);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <span className="text-[9px] font-mono text-accent-orange uppercase tracking-wider">
        Limit
      </span>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onBlur={handleSubmit}
        onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        placeholder="$0"
        className="w-16 bg-surface-alt border border-border rounded-sm px-1.5 py-0.5 text-[10px] font-mono text-accent-orange placeholder:text-text-muted focus:outline-none focus:border-accent-orange/40"
      />
    </div>
  );
}
