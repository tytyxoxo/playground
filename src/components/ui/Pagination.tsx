"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
  siblingCount?: number;
  className?: string;
}

function getPages(page: number, total: number, siblings: number): (number | "…")[] {
  const pages: (number | "…")[] = [1];
  const start = Math.max(2, page - siblings);
  const end   = Math.min(total - 1, page + siblings);
  if (start > 2) pages.push("…");
  for (let i = start; i <= end; i++) pages.push(i);
  if (end < total - 1) pages.push("…");
  if (total > 1) pages.push(total);
  return pages;
}

export function Pagination({ page, totalPages, onChange, siblingCount = 1, className }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = getPages(page, totalPages, siblingCount);
  const btn = "flex items-center justify-center h-8 min-w-8 px-2 rounded-md text-sm font-medium transition-colors";

  return (
    <div className={cn("flex items-center gap-1", className)}>
      <button
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        className={cn(btn, "text-neutral-500 hover:bg-neutral-100 disabled:opacity-40 disabled:cursor-not-allowed")}
      >
        <ChevronLeft size={15} />
      </button>

      {pages.map((p, i) =>
        p === "…" ? (
          <span key={`e${i}`} className="px-1 text-neutral-400 text-sm select-none">…</span>
        ) : (
          <button
            key={p}
            onClick={() => onChange(p)}
            className={cn(btn, p === page ? "bg-neutral-900 text-white" : "text-neutral-600 hover:bg-neutral-100")}
          >
            {p}
          </button>
        )
      )}

      <button
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        className={cn(btn, "text-neutral-500 hover:bg-neutral-100 disabled:opacity-40 disabled:cursor-not-allowed")}
      >
        <ChevronRight size={15} />
      </button>
    </div>
  );
}
