"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface ToggleProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  description?: string;
  size?: "sm" | "md";
  disabled?: boolean;
  className?: string;
}

export function Toggle({
  checked = false,
  onChange,
  label,
  description,
  size = "md",
  disabled,
  className,
}: ToggleProps) {
  const sizes = {
    sm: { track: "w-7 h-4",   thumb: "w-3 h-3",     translate: "translate-x-3" },
    md: { track: "w-9 h-5",   thumb: "w-3.5 h-3.5", translate: "translate-x-4" },
  };
  const { track, thumb, translate } = sizes[size];

  return (
    <label
      className={cn(
        "flex items-start gap-3 cursor-pointer group",
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
    >
      <div className="shrink-0 mt-0.5">
        <input
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={(e) => onChange?.(e.target.checked)}
          className="sr-only"
        />
        <div
          className={cn(
            "relative rounded-full transition-colors duration-200",
            track,
            checked ? "bg-neutral-900" : "bg-neutral-200 group-hover:bg-neutral-300"
          )}
        >
          <div
            className={cn(
              "absolute left-0.5 top-1/2 -translate-y-1/2 bg-white rounded-full shadow-sm transition-transform duration-200",
              thumb,
              checked && translate
            )}
          />
        </div>
      </div>
      {(label || description) && (
        <div>
          {label && (
            <span className="text-sm font-medium text-neutral-800 leading-none block">
              {label}
            </span>
          )}
          {description && (
            <span className="text-xs text-neutral-400 mt-0.5 block">{description}</span>
          )}
        </div>
      )}
    </label>
  );
}
