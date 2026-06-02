"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn("flex items-center gap-1 flex-wrap", className)}>
      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        return (
          <React.Fragment key={i}>
            {i > 0 && <ChevronRight size={13} className="text-neutral-300 shrink-0" />}
            {isLast || !item.href ? (
              <span className={cn("text-sm", isLast ? "font-medium text-neutral-900" : "text-neutral-400")}>
                {item.label}
              </span>
            ) : (
              <Link href={item.href} className="text-sm text-neutral-400 hover:text-neutral-700 transition-colors">
                {item.label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
