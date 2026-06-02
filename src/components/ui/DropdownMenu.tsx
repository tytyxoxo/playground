"use client";

import React, { useState, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

export interface DropdownItem {
  label: string;
  icon?: React.ElementType;
  onClick?: () => void;
  variant?: "default" | "danger";
  disabled?: boolean;
  separator?: boolean;
}

interface DropdownMenuProps {
  trigger: React.ReactElement;
  items: DropdownItem[];
  align?: "left" | "right";
}

export function DropdownMenu({ trigger, items, align = "right" }: DropdownMenuProps) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const wrapRef = useRef<HTMLSpanElement>(null);

  const handleClick = useCallback(() => {
    if (open) { setOpen(false); return; }
    if (!wrapRef.current) return;
    const r = wrapRef.current.getBoundingClientRect();
    setCoords({ top: r.bottom + 4, left: align === "right" ? r.right : r.left });
    setOpen(true);
  }, [open, align]);

  return (
    <>
      <span ref={wrapRef} className="inline-flex" onClick={handleClick}>
        {trigger}
      </span>
      {open && createPortal(
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div
            className={cn(
              "fixed z-50 min-w-44 rounded-lg border border-neutral-200 bg-white shadow-lg overflow-hidden",
              align === "right" ? "-translate-x-full" : ""
            )}
            style={{ top: coords.top, left: coords.left }}
          >
            <div className="p-1">
              {items.map((item, i) => (
                <React.Fragment key={i}>
                  {item.separator && <div className="my-1 border-t border-neutral-100" />}
                  <button
                    disabled={item.disabled}
                    onClick={() => { setOpen(false); item.onClick?.(); }}
                    className={cn(
                      "w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-sm transition-colors text-left",
                      item.variant === "danger"
                        ? "text-red-600 hover:bg-red-50"
                        : "text-neutral-700 hover:bg-neutral-100",
                      item.disabled && "opacity-40 cursor-not-allowed pointer-events-none"
                    )}
                  >
                    {item.icon && <item.icon size={14} className="shrink-0" />}
                    {item.label}
                  </button>
                </React.Fragment>
              ))}
            </div>
          </div>
        </>,
        document.body
      )}
    </>
  );
}
