import React from "react";
import { CheckCircle2, AlertTriangle, XCircle, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface AlertProps {
  variant?: "success" | "warning" | "danger" | "info";
  title: string;
  description?: string;
  onClose?: () => void;
  className?: string;
}

const config = {
  success: {
    container: "bg-emerald-50 border-emerald-200 text-emerald-800",
    icon: CheckCircle2,
    iconClass: "text-emerald-500",
    closeClass: "text-emerald-400 hover:text-emerald-700 hover:bg-emerald-100",
  },
  warning: {
    container: "bg-amber-50 border-amber-200 text-amber-800",
    icon: AlertTriangle,
    iconClass: "text-amber-500",
    closeClass: "text-amber-400 hover:text-amber-700 hover:bg-amber-100",
  },
  danger: {
    container: "bg-red-50 border-red-200 text-red-800",
    icon: XCircle,
    iconClass: "text-red-500",
    closeClass: "text-red-400 hover:text-red-700 hover:bg-red-100",
  },
  info: {
    container: "bg-blue-50 border-blue-200 text-blue-800",
    icon: Info,
    iconClass: "text-blue-500",
    closeClass: "text-blue-400 hover:text-blue-700 hover:bg-blue-100",
  },
};

export function Alert({ variant = "info", title, description, onClose, className }: AlertProps) {
  const { container, icon: Icon, iconClass, closeClass } = config[variant];

  return (
    <div className={cn("flex gap-3 p-4 rounded-xl border", container, className)}>
      <Icon size={17} className={cn("shrink-0 mt-0.5", iconClass)} />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold">{title}</p>
        {description && <p className="text-sm mt-0.5 opacity-80">{description}</p>}
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className={cn("shrink-0 p-0.5 rounded transition-colors self-start", closeClass)}
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
}
