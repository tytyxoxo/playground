"use client";

import React from "react";
import { Check, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface CheckboxProps {
  checked?: boolean;
  indeterminate?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  className?: string;
}

export function Checkbox({
  checked = false,
  indeterminate = false,
  onChange,
  label,
  description,
  disabled,
  className,
}: CheckboxProps) {
  const isChecked = indeterminate || checked;

  return (
    <label
      className={cn(
        "flex items-start gap-3 cursor-pointer group",
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
    >
      <div className="relative mt-0.5 shrink-0">
        <input
          type="checkbox"
          checked={isChecked}
          disabled={disabled}
          onChange={(e) => onChange?.(e.target.checked)}
          className="sr-only"
        />
        <div
          className={cn(
            "h-4 w-4 rounded flex items-center justify-center border-2 transition-all duration-150",
            isChecked
              ? "bg-neutral-900 border-neutral-900"
              : "bg-white border-neutral-300 group-hover:border-neutral-500"
          )}
        >
          {indeterminate ? (
            <Minus size={10} className="text-white" strokeWidth={3} />
          ) : checked ? (
            <Check size={10} className="text-white" strokeWidth={3} />
          ) : null}
        </div>
      </div>
      {(label || description) && (
        <div>
          {label && (
            <span className="text-sm font-medium text-neutral-800 leading-5 block">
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
