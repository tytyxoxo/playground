"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export function Textarea({ label, hint, error, className, ...props }: TextareaProps) {
  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label className="block text-sm font-medium text-neutral-700">{label}</label>
      )}
      <textarea
        className={cn(
          "w-full rounded-lg border px-3 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 outline-none transition-colors resize-y min-h-[80px]",
          error
            ? "border-red-400 focus:border-red-500 bg-red-50/30"
            : "border-neutral-300 focus:border-neutral-900 bg-white",
          props.disabled && "opacity-50 cursor-not-allowed bg-neutral-50",
          className
        )}
        {...props}
      />
      {(hint || error) && (
        <p className={cn("text-xs", error ? "text-red-500" : "text-neutral-400")}>
          {error ?? hint}
        </p>
      )}
    </div>
  );
}
