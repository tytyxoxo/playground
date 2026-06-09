"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface ProgressProps {
  value: number;
  max?: number;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "success" | "warning" | "danger";
  label?: string;
  showValue?: boolean;
  className?: string;
}

const sizes    = { sm: "h-1", md: "h-2", lg: "h-3" };
const variants = { default: "bg-neutral-900", success: "bg-emerald-500 dark:bg-emerald-400", warning: "bg-amber-500 dark:bg-amber-400", danger: "bg-red-500 dark:bg-red-400" };

export function Progress({ value, max = 100, size = "md", variant = "default", label, showValue = false, className }: ProgressProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className={cn("w-full", className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between mb-1.5">
          {label    && <span className="text-xs font-medium text-neutral-600">{label}</span>}
          {showValue && <span className="text-xs text-neutral-400">{Math.round(pct)}%</span>}
        </div>
      )}
      <div className={cn("w-full rounded-full bg-neutral-100", sizes[size])}>
        <div
          className={cn("h-full rounded-full transition-all duration-300", variants[variant])}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
