import React from "react";
import { cn } from "@/lib/utils";

interface AvatarProps {
  name?: string;
  src?: string;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}

const sizeStyles = {
  xs: "h-5 w-5 text-[10px]",
  sm: "h-7 w-7 text-xs",
  md: "h-9 w-9 text-sm",
  lg: "h-11 w-11 text-base",
};

// Generate a consistent color based on the name string
const colorPalette = [
  "bg-violet-100 text-violet-700",
  "bg-blue-100 text-blue-700",
  "bg-emerald-100 text-emerald-700",
  "bg-amber-100 text-amber-700",
  "bg-rose-100 text-rose-700",
  "bg-cyan-100 text-cyan-700",
  "bg-orange-100 text-orange-700",
];

function getColor(name: string) {
  const index = name.charCodeAt(0) % colorPalette.length;
  return colorPalette[index];
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function Avatar({
  name = "User",
  src,
  size = "md",
  className,
}: AvatarProps) {
  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={cn(
          sizeStyles[size],
          "rounded-full object-cover ring-2 ring-white",
          className,
        )}
      />
    );
  }

  return (
    <div
      className={cn(
        sizeStyles[size],
        "flex items-center justify-center rounded-full font-semibold ring-2 ring-white shrink-0",
        getColor(name),
        className,
      )}
      aria-label={name}
      title={name}
    >
      {getInitials(name)}
    </div>
  );
}
