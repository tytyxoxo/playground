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
  const [dropdownStyle, setDropdownStyle] = useState({ top: 0, left: 0, width: 0 });
  const btnRef = useRef<HTMLButtonElement>(null);
  const selected = options.find((o) => o.value === value);

  const openDropdown = () => {
    if (btnRef.current) {
      const r = btnRef.current.getBoundingClientRect();
      setDropdownStyle({ top: r.bottom + 4, left: r.left, width: r.width });
    }
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    document.addEventListener("mousedown", close);
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("mousedown", close);
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
    };
  }, [open]);

  return (
    <div className={cn("flex flex-col space-y-1.5 w-full", className)}>
      {label && <label className="text-sm font-medium text-neutral-700">{label}</label>}
      <div className="relative">
        <button
          ref={btnRef}
          type="button"
          disabled={disabled}
          onClick={(e) => { e.stopPropagation(); open ? setOpen(false) : openDropdown(); }}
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
          <div
            className="fixed z-9999 bg-white border border-neutral-200 rounded-lg shadow-lg overflow-hidden"
            style={{ top: dropdownStyle.top, left: dropdownStyle.left, width: dropdownStyle.width }}
            onMouseDown={(e) => e.stopPropagation()}
          >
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
