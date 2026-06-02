import React from "react";
import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
  rounded?: "sm" | "md" | "lg" | "full";
}

export function Skeleton({ className, rounded = "md" }: SkeletonProps) {
  const roundedStyles = {
    sm: "rounded-sm",
    md: "rounded-md",
    lg: "rounded-lg",
    full: "rounded-full",
  };

  return (
    <div
      className={cn(
        "animate-pulse bg-neutral-200",
        roundedStyles[rounded],
        className
      )}
    />
  );
}

// Pre-built skeleton patterns
export function SkeletonCard() {
  return (
    <div className="bg-white rounded-xl border border-neutral-200 p-5 space-y-3 w-full">
      <div className="flex items-center gap-3">
        <Skeleton className="h-9 w-9" rounded="full" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-3.5 w-32" />
          <Skeleton className="h-3 w-20" />
        </div>
      </div>
      <Skeleton className="h-3 w-full" />
      <Skeleton className="h-3 w-4/5" />
      <Skeleton className="h-3 w-3/5" />
    </div>
  );
}

export function SkeletonTable({ rows = 4 }: { rows?: number }) {
  return (
    <div className="w-full rounded-xl border border-neutral-200 overflow-hidden bg-white">
      {/* Header */}
      <div className="px-4 py-3 border-b border-neutral-200 flex gap-6">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-3 w-16" />
        <Skeleton className="h-3 w-16" />
      </div>
      {/* Rows */}
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="px-4 py-3.5 border-b border-neutral-100 last:border-0 flex items-center gap-6">
          <div className="flex items-center gap-2.5 flex-1">
            <Skeleton className="h-7 w-7" rounded="full" />
            <Skeleton className="h-3 w-28" />
          </div>
          <Skeleton className="h-3 w-14" />
          <Skeleton className="h-5 w-14" rounded="full" />
        </div>
      ))}
    </div>
  );
}
