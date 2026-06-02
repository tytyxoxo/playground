"use client";

import React, { useState, useCallback, useEffect } from "react";
import { createPortal } from "react-dom";
import { CheckCircle2, AlertTriangle, XCircle, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type ToastVariant = "success" | "warning" | "danger" | "info" | "default";

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant?: ToastVariant;
  duration?: number;
}

const variantConfig: Record<
  ToastVariant,
  { icon: React.ElementType; iconClass: string; bar: string }
> = {
  success: { icon: CheckCircle2,   iconClass: "text-emerald-500", bar: "bg-emerald-500" },
  warning: { icon: AlertTriangle,  iconClass: "text-amber-500",   bar: "bg-amber-500"   },
  danger:  { icon: XCircle,        iconClass: "text-red-500",     bar: "bg-red-500"     },
  info:    { icon: Info,           iconClass: "text-blue-500",    bar: "bg-blue-500"    },
  default: { icon: Info,           iconClass: "text-neutral-400", bar: "bg-neutral-300" },
};

function ToastCard({
  toast: t,
  onDismiss,
}: {
  toast: ToastItem;
  onDismiss: (id: string) => void;
}) {
  const [visible, setVisible] = useState(false);
  const { icon: Icon, iconClass, bar } = variantConfig[t.variant ?? "default"];

  const close = useCallback(() => {
    setVisible(false);
    setTimeout(() => onDismiss(t.id), 250);
  }, [t.id, onDismiss]);

  useEffect(() => {
    const enter = setTimeout(() => setVisible(true), 10);
    const exit  = setTimeout(close, t.duration ?? 4000);
    return () => { clearTimeout(enter); clearTimeout(exit); };
  }, [close, t.duration]);

  return (
    <div
      className={cn(
        "relative flex items-start gap-3 bg-white border border-neutral-200 rounded-xl shadow-lg px-4 py-3.5 w-80 overflow-hidden transition-all duration-250",
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
      )}
    >
      <div className={cn("absolute inset-y-0 left-0 w-1", bar)} />
      <Icon size={15} className={cn("shrink-0 mt-0.5 ml-1", iconClass)} />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-neutral-900 leading-snug">{t.title}</p>
        {t.description && (
          <p className="text-xs text-neutral-500 mt-0.5 leading-snug">{t.description}</p>
        )}
      </div>
      <button
        onClick={close}
        className="shrink-0 text-neutral-400 hover:text-neutral-700 transition-colors mt-0.5"
      >
        <X size={13} />
      </button>
    </div>
  );
}

// ─── Hook ────────────────────────────────────────────────────────
export function useToast() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const toast = useCallback((item: Omit<ToastItem, "id">) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { ...item, id }]);
  }, []);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { toasts, toast, dismiss };
}

// ─── Toaster (portal) ────────────────────────────────────────────
export type ToastPosition =
  | "top-right" | "top-left" | "top-center"
  | "bottom-right" | "bottom-left" | "bottom-center";

const positionClasses: Record<ToastPosition, string> = {
  "top-right":     "top-4 right-4 items-end",
  "top-left":      "top-4 left-4 items-start",
  "top-center":    "top-4 left-1/2 -translate-x-1/2 items-center",
  "bottom-right":  "bottom-4 right-4 items-end",
  "bottom-left":   "bottom-4 left-4 items-start",
  "bottom-center": "bottom-4 left-1/2 -translate-x-1/2 items-center",
};

interface ToasterProps {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
  position?: ToastPosition;
}

export function Toaster({ toasts, onDismiss, position = "bottom-right" }: ToasterProps) {
  if (toasts.length === 0) return null;
  return createPortal(
    <div
      className={cn(
        "fixed z-[100] flex flex-col gap-2 pointer-events-none",
        positionClasses[position]
      )}
    >
      {toasts.map((t) => (
        <div key={t.id} className="pointer-events-auto">
          <ToastCard toast={t} onDismiss={onDismiss} />
        </div>
      ))}
    </div>,
    document.body
  );
}
