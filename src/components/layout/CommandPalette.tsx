"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import {
  Search,
  LayoutDashboard,
  Users,
  BarChart2,
  FileText,
  Settings,
  AppWindow,
  Database,
  Globe,
  Inbox,
  Columns3,
  Settings2,
  GraduationCap,
  FlaskConical,
  TriangleAlert,
  CircleUser,
  Tag,
  Navigation2,
  Square,
  CreditCard,
  ToggleLeft,
  Palette,
  EllipsisVertical,
  PackageOpen,
  Type,
  MoreHorizontal,
  Activity,
  Disc,
  ChevronDown,
  Minus,
  Loader2,
  Table2,
  Layers,
  AlignLeft,
  BellRing,
  MessageCircle,
} from "lucide-react";

// ─── Command registry ─────────────────────────────────────────────
interface Command {
  id: string;
  label: string;
  group: string;
  href: string;
  icon: React.ElementType;
}

const commands: Command[] = [
  // Main
  { id: "overview",   label: "Overview",    group: "Main",       href: "/dashboard",                    icon: LayoutDashboard },
  { id: "users",      label: "Users",       group: "Main",       href: "/dashboard/users",              icon: Users           },
  { id: "analytics",  label: "Analytics",   group: "Main",       href: "/dashboard/analytics",          icon: BarChart2       },
  { id: "reports",    label: "Reports",     group: "Main",       href: "/dashboard/reports",            icon: FileText        },
  // Settings
  { id: "settings",   label: "Settings",    group: "Settings",   href: "/dashboard/settings",           icon: Settings        },
  // Templates
  { id: "tpl-gallery", label: "Gallery",    group: "Templates",  href: "/dashboard/templates",          icon: AppWindow       },
  { id: "tpl-crud",    label: "CRUD Admin", group: "Templates",  href: "/dashboard/templates/crud",     icon: Database        },
  { id: "tpl-landing",  label: "Landing Page",  group: "Templates",  href: "/dashboard/templates/landing",  icon: Globe      },
  { id: "tpl-inbox",   label: "Inbox",         group: "Templates",  href: "/dashboard/templates/inbox",    icon: Inbox      },
  { id: "tpl-kanban",  label: "Sprint Board",  group: "Templates",  href: "/dashboard/templates/sprint_board",   icon: Columns3   },
  { id: "tpl-settings",       label: "Settings",       group: "Templates",  href: "/dashboard/templates/settings",       icon: Settings2     },
  { id: "tpl-learning-course", label: "Learning Course", group: "Templates",  href: "/dashboard/templates/learning_course", icon: GraduationCap },
  // Playground / Components
  { id: "c-playground", label: "Playground",  group: "Components", href: "/dashboard/playground",              icon: FlaskConical    },
  { id: "c-alert",      label: "Alert",        group: "Components", href: "/dashboard/playground#alert",       icon: TriangleAlert   },
  { id: "c-avatar",     label: "Avatar",       group: "Components", href: "/dashboard/playground#avatar",      icon: CircleUser      },
  { id: "c-badge",      label: "Badge",        group: "Components", href: "/dashboard/playground#badge",       icon: Tag             },
  { id: "c-breadcrumb", label: "Breadcrumb",   group: "Components", href: "/dashboard/playground#breadcrumb",  icon: Navigation2     },
  { id: "c-button",     label: "Button",       group: "Components", href: "/dashboard/playground#button",      icon: Square          },
  { id: "c-card",       label: "Card",         group: "Components", href: "/dashboard/playground#card",        icon: CreditCard      },
  { id: "c-checkbox",   label: "Checkbox",     group: "Components", href: "/dashboard/playground#checkbox",    icon: ToggleLeft      },
  { id: "c-colors",     label: "Colors",       group: "Components", href: "/dashboard/playground#colors",      icon: Palette         },
  { id: "c-dropdown",   label: "Dropdown",     group: "Components", href: "/dashboard/playground#dropdown",    icon: EllipsisVertical},
  { id: "c-empty",      label: "Empty State",  group: "Components", href: "/dashboard/playground#empty",       icon: PackageOpen     },
  { id: "c-input",      label: "Input",        group: "Components", href: "/dashboard/playground#input",       icon: Type            },
  { id: "c-modal",      label: "Modal",        group: "Components", href: "/dashboard/playground#modal",       icon: AppWindow       },
  { id: "c-pagination", label: "Pagination",   group: "Components", href: "/dashboard/playground#pagination",  icon: MoreHorizontal  },
  { id: "c-progress",   label: "Progress",     group: "Components", href: "/dashboard/playground#progress",    icon: Activity        },
  { id: "c-radio",      label: "Radio",        group: "Components", href: "/dashboard/playground#radio",       icon: Disc            },
  { id: "c-select",     label: "Select",       group: "Components", href: "/dashboard/playground#select",      icon: ChevronDown     },
  { id: "c-skeleton",   label: "Skeleton",     group: "Components", href: "/dashboard/playground#skeleton",    icon: Minus           },
  { id: "c-spinner",    label: "Spinner",      group: "Components", href: "/dashboard/playground#spinner",     icon: Loader2         },
  { id: "c-table",      label: "Table",        group: "Components", href: "/dashboard/playground#table",       icon: Table2          },
  { id: "c-tabs",       label: "Tabs",         group: "Components", href: "/dashboard/playground#tabs",        icon: Layers          },
  { id: "c-textarea",   label: "Textarea",     group: "Components", href: "/dashboard/playground#textarea",    icon: AlignLeft       },
  { id: "c-toaster",    label: "Toaster",      group: "Components", href: "/dashboard/playground#toaster",     icon: BellRing        },
  { id: "c-toggle",     label: "Toggle",       group: "Components", href: "/dashboard/playground#toggle",      icon: ToggleLeft      },
  { id: "c-tooltip",    label: "Tooltip",      group: "Components", href: "/dashboard/playground#tooltip",     icon: MessageCircle   },
];

// ─── Palette UI ───────────────────────────────────────────────────
function PalettePanel({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const filtered = query.trim()
    ? commands.filter(
        (c) =>
          c.label.toLowerCase().includes(query.toLowerCase()) ||
          c.group.toLowerCase().includes(query.toLowerCase()),
      )
    : commands;

  // Group filtered results
  const grouped = filtered.reduce<Record<string, Command[]>>((acc, cmd) => {
    (acc[cmd.group] ??= []).push(cmd);
    return acc;
  }, {});

  // Flat list for keyboard nav
  const flat = Object.values(grouped).flat();

  const navigate = useCallback(
    (cmd: Command) => {
      onClose();
      router.push(cmd.href);
    },
    [onClose, router],
  );


  // Scroll active item into view
  useEffect(() => {
    const el = listRef.current?.querySelector(`[data-idx="${activeIdx}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [activeIdx]);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Global Esc listener — works even when input is not focused
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => Math.min(i + 1, flat.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (flat[activeIdx]) navigate(flat[activeIdx]);
    } else if (e.key === "Escape") {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4"
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/25 backdrop-blur-[2px]" onClick={onClose} />

      {/* Panel */}
      <div className="relative w-full max-w-lg bg-white rounded-xl shadow-2xl border border-neutral-200 overflow-hidden">
        {/* Search input */}
        <div className="flex items-center gap-3 px-4 border-b border-neutral-100">
          <Search size={15} className="text-neutral-400 shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => { setQuery(e.target.value); setActiveIdx(0); }}
            onKeyDown={handleKey}
            placeholder="Search pages and components…"
            className="flex-1 py-4 text-sm text-neutral-900 placeholder:text-neutral-400 bg-transparent outline-none"
          />
          <kbd className="hidden sm:inline-flex items-center rounded border border-neutral-200 bg-neutral-50 px-1.5 py-0.5 text-[10px] text-neutral-400 font-mono">
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div ref={listRef} className="max-h-80 overflow-y-auto py-2">
          {flat.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-neutral-400">
              No results for &ldquo;{query}&rdquo;
            </p>
          ) : (
            Object.entries(grouped).map(([group, items]) => {
              const groupStartIdx = flat.indexOf(items[0]);
              return (
                <div key={group}>
                  <p className="px-4 pt-3 pb-1.5 text-[10px] font-semibold uppercase tracking-widest text-neutral-400">
                    {group}
                  </p>
                  {items.map((cmd, i) => {
                    const idx = groupStartIdx + i;
                    const Icon = cmd.icon;
                    const isActive = idx === activeIdx;
                    return (
                      <button
                        key={cmd.id}
                        data-idx={idx}
                        onMouseEnter={() => setActiveIdx(idx)}
                        onClick={() => navigate(cmd)}
                        className={`w-full flex items-center gap-3 px-4 py-2 text-sm text-left transition-colors ${
                          isActive
                            ? "bg-neutral-100 text-neutral-900"
                            : "text-neutral-600 hover:text-neutral-900"
                        }`}
                      >
                        <span
                          className={`flex h-6 w-6 items-center justify-center rounded-md border shrink-0 ${
                            isActive
                              ? "border-neutral-300 bg-white"
                              : "border-neutral-200 bg-neutral-50"
                          }`}
                        >
                          <Icon size={12} />
                        </span>
                        {cmd.label}
                      </button>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>

        {/* Footer hint */}
        <div className="flex items-center gap-4 px-4 py-2.5 border-t border-neutral-100 bg-neutral-50">
          <span className="flex items-center gap-1.5 text-[11px] text-neutral-400">
            <kbd className="rounded border border-neutral-200 bg-white px-1 py-0.5 text-[10px] font-mono">↑↓</kbd>
            navigate
          </span>
          <span className="flex items-center gap-1.5 text-[11px] text-neutral-400">
            <kbd className="rounded border border-neutral-200 bg-white px-1 py-0.5 text-[10px] font-mono">↵</kbd>
            open
          </span>
          <span className="flex items-center gap-1.5 text-[11px] text-neutral-400">
            <kbd className="rounded border border-neutral-200 bg-white px-1 py-0.5 text-[10px] font-mono">ESC</kbd>
            close
          </span>
        </div>
      </div>
    </div>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────
export function useCommandPalette() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const portal =
    open && typeof document !== "undefined"
      ? createPortal(<PalettePanel onClose={() => setOpen(false)} />, document.body)
      : null;

  return { open, setOpen, portal };
}
