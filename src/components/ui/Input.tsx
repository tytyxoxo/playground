import React from "react";
import { cn } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export function Input({
  label,
  error,
  hint,
  leftIcon,
  rightIcon,
  className,
  id,
  ...props
}: InputProps) {
  const inputId = id || React.useId();

  return (
    <div className="flex flex-col space-y-1.5 w-full">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-neutral-700">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {leftIcon && (
          <span className="absolute left-3 text-neutral-400 pointer-events-none flex items-center">
            {leftIcon}
          </span>
        )}
        <input
          id={inputId}
          className={cn(
            "w-full border rounded-md shadow-sm bg-white text-sm text-neutral-900",
            "placeholder:text-neutral-400",
            "focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-neutral-900",
            "transition-colors duration-150",
            "py-2 px-3",
            leftIcon && "pl-9",
            rightIcon && "pr-9",
            error
              ? "border-red-400 focus:ring-red-500 focus:border-red-500"
              : "border-neutral-300",
            className
          )}
          {...props}
        />
        {rightIcon && (
          <span className="absolute right-3 text-neutral-400 flex items-center">
            {rightIcon}
          </span>
        )}
      </div>
      {hint && !error && <p className="text-xs text-neutral-400">{hint}</p>}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
