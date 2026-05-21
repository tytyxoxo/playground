"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SelectOption {
  label: string;
  value: string;
}

interface SelectProps {
  options: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  label?: string;
  hint?: string;
  error?: string;
  disabled?: boolean;
  className?: string;
}

export function Select({
  options, value, onChange, placeholder = "Select…",
  label, hint, error, disabled, className,
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className={cn("flex flex-col space-y-1.5 w-full", className)}>
      {label && <label className="text-sm font-medium text-neutral-700">{label}</label>}
      <div ref={ref} className="relative">
        <button
          type="button"
          disabled={disabled}
          onClick={() => setOpen((p) => !p)}
          className={cn(
            "w-full flex items-center justify-between gap-2 px-3 py-2 border rounded-md text-sm bg-white shadow-sm transition-colors",
            "focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-neutral-900",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            error ? "border-red-400" : "border-neutral-300 hover:border-neutral-400",
            open && "ring-2 ring-neutral-900 border-neutral-900"
          )}
        >
          <span className={cn("truncate", selected ? "text-neutral-900" : "text-neutral-400")}>
            {selected ? selected.label : placeholder}
          </span>
          <ChevronDown
            size={14}
            className={cn("shrink-0 text-neutral-400 transition-transform duration-150", open && "rotate-180")}
          />
        </button>

        {open && (
          <div className="absolute z-50 mt-1 w-full bg-white border border-neutral-200 rounded-lg shadow-lg overflow-hidden">
            <div className="p-1 max-h-56 overflow-y-auto">
              {options.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => { onChange?.(opt.value); setOpen(false); }}
                  className={cn(
                    "w-full flex items-center justify-between px-2.5 py-2 text-sm rounded-md transition-colors",
                    opt.value === value
                      ? "bg-neutral-900 text-white"
                      : "text-neutral-700 hover:bg-neutral-100"
                  )}
                >
                  {opt.label}
                  {opt.value === value && <Check size={13} className="shrink-0" />}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      {hint && !error && <p className="text-xs text-neutral-400">{hint}</p>}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
