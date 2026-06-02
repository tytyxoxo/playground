"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface RadioOption {
  label: string;
  value: string;
  description?: string;
  disabled?: boolean;
}

interface RadioGroupProps {
  options: RadioOption[];
  value?: string;
  onChange?: (value: string) => void;
  name?: string;
  orientation?: "vertical" | "horizontal";
  className?: string;
}

export function RadioGroup({
  options,
  value,
  onChange,
  name,
  orientation = "vertical",
  className,
}: RadioGroupProps) {
  return (
    <div
      className={cn(
        "flex",
        orientation === "vertical" ? "flex-col gap-2.5" : "flex-row flex-wrap gap-4",
        className
      )}
    >
      {options.map((opt) => {
        const checked = opt.value === value;
        return (
          <label
            key={opt.value}
            className={cn(
              "flex items-center gap-3 cursor-pointer group",
              opt.disabled && "opacity-50 cursor-not-allowed"
            )}
          >
            <div className="relative shrink-0">
              <input
                type="radio"
                name={name}
                value={opt.value}
                checked={checked}
                disabled={opt.disabled}
                onChange={() => onChange?.(opt.value)}
                className="sr-only"
              />
              <div
                className={cn(
                  "h-4 w-4 rounded-full border-2 flex items-center justify-center transition-all duration-150",
                  checked
                    ? "border-neutral-900 bg-neutral-900"
                    : "border-neutral-300 bg-white group-hover:border-neutral-500"
                )}
              >
                {checked && (
                  <div className="h-1.5 w-1.5 rounded-full bg-white" />
                )}
              </div>
            </div>
            {(opt.label || opt.description) && (
              <div>
                <span className="text-sm font-medium text-neutral-800 leading-none block">
                  {opt.label}
                </span>
                {opt.description && (
                  <span className="text-xs text-neutral-400 mt-0.5 block">
                    {opt.description}
                  </span>
                )}
              </div>
            )}
          </label>
        );
      })}
    </div>
  );
}
