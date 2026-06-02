"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

type TooltipSide = "top" | "bottom" | "left" | "right";

interface TooltipProps {
  content: React.ReactNode;
  side?: TooltipSide;
  delay?: number;
  className?: string;
  children: React.ReactElement;
}

const translate: Record<TooltipSide, string> = {
  top:    "-translate-x-1/2 -translate-y-full",
  bottom: "-translate-x-1/2",
  left:   "-translate-x-full -translate-y-1/2",
  right:  "-translate-y-1/2",
};

export function Tooltip({ content, side = "top", delay = 250, className, children }: TooltipProps) {
  const [visible, setVisible] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const wrapRef = useRef<HTMLSpanElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = useCallback(() => {
    timer.current = setTimeout(() => {
      if (!wrapRef.current) return;
      const r = wrapRef.current.getBoundingClientRect();
      const gap = 8;
      const pos = {
        top:    { top: r.top - gap,          left: r.left + r.width / 2 },
        bottom: { top: r.bottom + gap,       left: r.left + r.width / 2 },
        left:   { top: r.top + r.height / 2, left: r.left - gap         },
        right:  { top: r.top + r.height / 2, left: r.right + gap        },
      };
      setCoords(pos[side]);
      setVisible(true);
    }, delay);
  }, [side, delay]);

  const hide = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    setVisible(false);
  }, []);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  return (
    <>
      <span
        ref={wrapRef}
        className="inline-flex"
        onMouseEnter={show}
        onMouseLeave={hide}
        onFocus={show}
        onBlur={hide}
      >
        {children}
      </span>
      {visible && createPortal(
        <div
          className={cn(
            "fixed z-[200] px-2 py-1 text-xs text-white bg-neutral-900 rounded-md shadow-sm whitespace-nowrap pointer-events-none",
            translate[side],
            className
          )}
          style={{ top: coords.top, left: coords.left }}
        >
          {content}
        </div>,
        document.body
      )}
    </>
  );
}
