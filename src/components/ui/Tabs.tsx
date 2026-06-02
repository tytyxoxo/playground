"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

export interface TabItem {
  id: string;
  label: string;
  count?: number;
  disabled?: boolean;
  content?: React.ReactNode;
}

interface TabsProps {
  tabs: TabItem[];
  defaultTab?: string;
  variant?: "underline" | "pill";
  onChange?: (id: string) => void;
  className?: string;
}

export function Tabs({ tabs, defaultTab, variant = "underline", onChange, className }: TabsProps) {
  const [active, setActive] = useState(defaultTab ?? tabs[0]?.id);

  const handleChange = (id: string) => {
    setActive(id);
    onChange?.(id);
  };

  const currentTab = tabs.find((t) => t.id === active);

  return (
    <div className={cn("w-full", className)}>
      {/* Tab list */}
      <div
        className={cn(
          "flex",
          variant === "underline" && "border-b border-neutral-200 gap-0",
          variant === "pill" && "bg-neutral-100 p-1 rounded-lg gap-1 w-fit"
        )}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            disabled={tab.disabled}
            onClick={() => !tab.disabled && handleChange(tab.id)}
            className={cn(
              "inline-flex items-center gap-2 text-sm font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed",
              variant === "underline" && [
                "px-4 py-2.5 border-b-2 -mb-px",
                active === tab.id
                  ? "border-neutral-900 text-neutral-900"
                  : "border-transparent text-neutral-500 hover:text-neutral-900 hover:border-neutral-300",
              ],
              variant === "pill" && [
                "px-3.5 py-1.5 rounded-md text-sm",
                active === tab.id
                  ? "bg-white text-neutral-900 shadow-sm"
                  : "text-neutral-500 hover:text-neutral-700",
              ]
            )}
          >
            {tab.label}
            {tab.count !== undefined && (
              <span
                className={cn(
                  "text-[10px] font-semibold px-1.5 py-0.5 rounded-full",
                  active === tab.id
                    ? "bg-neutral-900 text-white"
                    : "bg-neutral-200 text-neutral-500"
                )}
              >
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {currentTab?.content && (
        <div className="mt-4">{currentTab.content}</div>
      )}
    </div>
  );
}
