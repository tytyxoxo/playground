"use client";

import React, { useEffect, useState, useRef } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  BarChart2,
  Settings,
  FileText,
  FlaskConical,
  LogOut,
  ChevronRight,
  Square,
  Type,
  CreditCard,
  Tag,
  CircleUser,
  Table2,
  PanelLeft,
  AppWindow,
  ChevronDown,
  Layers,
  Minus,
  ToggleLeft,
  TriangleAlert,
  Disc,
  Palette,
  Loader2,
  BellRing,
  Navigation2,
  EllipsisVertical,
  PackageOpen,
  MoreHorizontal,
  Activity,
  AlignLeft,
  MessageCircle,
  LayoutGrid,
  Database,
  Globe,
  Inbox,
  Columns3,
  Settings2,
  GraduationCap,
  X,
} from "lucide-react";
import { Avatar } from "@/components/ui";
import { useMobileNav } from "./MobileNavContext";

// ─── Nav config ────────────────────────────────────────────────
interface NavChild {
  name: string;
  href: string;
  icon?: React.ElementType;
}

interface NavItem {
  name: string;
  href?: string;
  icon: React.ElementType;
  children?: NavChild[];
}

const navGroups: { label: string; items: NavItem[] }[] = [
  {
    label: "Main",
    items: [
      { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
      { name: "Users", href: "/dashboard/users", icon: Users },
      { name: "Analytics", href: "/dashboard/analytics", icon: BarChart2 },
      { name: "Reports", href: "/dashboard/reports", icon: FileText },
    ],
  },
  {
    label: "Settings",
    items: [
      { name: "App Setting", href: "/dashboard/settings", icon: Settings },
    ],
  },
  {
    label: "Templates",
    items: [
      {
        name: "Templates",
        icon: LayoutGrid,
        children: [
          { name: "Gallery",      href: "/dashboard/templates",          icon: AppWindow  },
          { name: "CRUD Admin",   href: "/dashboard/templates/crud",     icon: Database   },
          { name: "Landing Page", href: "/dashboard/templates/landing",  icon: Globe      },
          { name: "Inbox",        href: "/dashboard/templates/inbox",    icon: Inbox      },
          { name: "Sprint Board", href: "/dashboard/templates/sprint_board",   icon: Columns3   },
          { name: "Template Setting", href: "/dashboard/templates/settings",     icon: Settings2     },
          { name: "Learning Course", href: "/dashboard/templates/learning_course", icon: GraduationCap },
        ],
      },
    ],
  },
  {
    label: "Developer",
    items: [
      {
        name: "Playground",
        icon: FlaskConical,
        children: [
          { name: "Alert",      href: "/dashboard/playground#alert",      icon: TriangleAlert   },
          { name: "Avatar",     href: "/dashboard/playground#avatar",     icon: CircleUser      },
          { name: "Badge",      href: "/dashboard/playground#badge",      icon: Tag             },
          { name: "Breadcrumb", href: "/dashboard/playground#breadcrumb", icon: Navigation2     },
          { name: "Button",     href: "/dashboard/playground#button",     icon: Square          },
          { name: "Card",       href: "/dashboard/playground#card",       icon: CreditCard      },
          { name: "Checkbox",   href: "/dashboard/playground#checkbox",   icon: ToggleLeft      },
          { name: "Colors",     href: "/dashboard/playground#colors",     icon: Palette         },
          { name: "Dropdown",   href: "/dashboard/playground#dropdown",   icon: EllipsisVertical},
          { name: "EmptyState", href: "/dashboard/playground#empty",      icon: PackageOpen     },
          { name: "Input",      href: "/dashboard/playground#input",      icon: Type            },
          { name: "Modal",      href: "/dashboard/playground#modal",      icon: AppWindow       },
          { name: "Pagination", href: "/dashboard/playground#pagination", icon: MoreHorizontal  },
          { name: "Progress",   href: "/dashboard/playground#progress",   icon: Activity        },
          { name: "Radio",      href: "/dashboard/playground#radio",      icon: Disc            },
          { name: "Select",     href: "/dashboard/playground#select",     icon: ChevronDown     },
          { name: "Skeleton",   href: "/dashboard/playground#skeleton",   icon: Minus           },
          { name: "Spinner",    href: "/dashboard/playground#spinner",    icon: Loader2         },
          { name: "Table",      href: "/dashboard/playground#table",      icon: Table2          },
          { name: "Tabs",       href: "/dashboard/playground#tabs",       icon: Layers          },
          { name: "Textarea",   href: "/dashboard/playground#textarea",   icon: AlignLeft       },
          { name: "Toaster",    href: "/dashboard/playground#toaster",    icon: BellRing        },
          { name: "Toggle",     href: "/dashboard/playground#toggle",     icon: ToggleLeft      },
          { name: "Tooltip",    href: "/dashboard/playground#tooltip",    icon: MessageCircle   },
        ],
      },
    ],
  },
];

// ─── Tooltip (collapsed mode) ──────────────────────────────────
function Tooltip({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="relative group/tip">
      {children}
      <span className="pointer-events-none absolute left-full top-1/2 ml-3 -translate-y-1/2 whitespace-nowrap rounded-md bg-neutral-900 px-2 py-1 text-xs text-white opacity-0 shadow-sm transition-opacity duration-150 group-hover/tip:opacity-100 z-50">
        {label}
      </span>
    </div>
  );
}

// ─── Single nav link ───────────────────────────────────────────
function NavLink({
  href,
  icon: Icon,
  name,
  active,
  collapsed,
  onClick,
}: {
  href: string;
  icon?: React.ElementType;
  name: string;
  active: boolean;
  collapsed: boolean;
  onClick?: () => void;
}) {
  const link = (
    <Link
      href={href}
      onClick={onClick}
      className={`flex items-center rounded-md text-sm font-medium transition-colors ${
        collapsed ? "justify-center p-2" : "gap-3 px-3 py-2"
      } ${
        active
          ? "bg-neutral-900 text-white"
          : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
      }`}
    >
      {Icon && <Icon size={15} className="shrink-0" />}
      {!collapsed && name}
    </Link>
  );

  return collapsed ? <Tooltip label={name}>{link}</Tooltip> : link;
}

// ─── Collapsible group item ────────────────────────────────────
function CollapsibleItem({
  item,
  pathname,
  collapsed,
  onNavigate,
}: {
  item: NavItem;
  pathname: string;
  collapsed: boolean;
  onNavigate?: () => void;
}) {
  const isChildActive = item.children?.some((c) => {
    const [base] = c.href.split("#");
    return pathname === base;
  });
  const [open, setOpen] = useState(isChildActive ?? false);
  const [flyout, setFlyout] = useState<{ top: number; left: number } | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const Icon = item.icon;

  const openFlyout = () => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    setFlyout({ top: rect.top, left: rect.right + 8 });
  };

  if (collapsed) {
    return (
      <>
        <button
          ref={buttonRef}
          onClick={openFlyout}
          className={`flex w-full items-center justify-center rounded-md p-2 transition-colors ${
            isChildActive
              ? "bg-neutral-100 text-neutral-900"
              : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
          }`}
        >
          <Icon size={15} className="shrink-0" />
        </button>

        {flyout && createPortal(
          <>
            <div className="fixed inset-0 z-40" onClick={() => setFlyout(null)} />
            <div
              className="fixed z-50 min-w-44 rounded-lg border border-neutral-200 bg-white shadow-lg overflow-hidden"
              style={{ top: flyout.top, left: flyout.left }}
            >
              <p className="px-3 py-2 text-[10px] font-semibold uppercase tracking-widest text-neutral-400 border-b border-neutral-100">
                {item.name}
              </p>
              <div className="p-1">
                {item.children?.map((child) => {
                  const ChildIcon = child.icon;
                  return (
                    <Link
                      key={child.name}
                      href={child.href}
                      onClick={() => setFlyout(null)}
                      className="flex items-center gap-2.5 px-2.5 py-2 rounded-md text-sm text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 transition-colors"
                    >
                      {ChildIcon && <ChildIcon size={13} className="shrink-0" />}
                      {child.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          </>,
          document.body
        )}
      </>
    );
  }

  return (
    <div>
      <button
        onClick={() => setOpen((p) => !p)}
        className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
          isChildActive
            ? "bg-neutral-100 text-neutral-900"
            : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
        }`}
      >
        <span className="flex items-center gap-3">
          <Icon size={15} className="shrink-0" />
          {item.name}
        </span>
        <ChevronRight
          size={13}
          className={`text-neutral-400 shrink-0 transition-transform duration-200 ${open ? "rotate-90" : ""}`}
        />
      </button>

      <div
        ref={contentRef}
        className="overflow-hidden transition-all duration-200 ease-in-out"
        style={{
          maxHeight: open ? (contentRef.current?.scrollHeight ?? 500) : 0,
          opacity: open ? 1 : 0,
        }}
      >
        {item.children && (
          <div className="ml-3 mt-0.5 pl-3 border-l border-neutral-200 space-y-0.5 pb-0.5">
            {item.children.map((child) => {
              const ChildIcon = child.icon;
              return (
                <Link
                  key={child.name}
                  href={child.href}
                  onClick={onNavigate}
                  className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-sm transition-colors text-neutral-500 hover:text-neutral-900 hover:bg-neutral-50 font-medium"
                >
                  {ChildIcon && <ChildIcon size={13} className="shrink-0" />}
                  {child.name}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── User profile + dropdown ───────────────────────────────────
function UserProfile({
  collapsed,
  onSignOut,
}: {
  collapsed: boolean;
  onSignOut: () => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      {/* Dropdown */}
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute bottom-full left-0 right-0 mb-2 z-50 rounded-lg border border-neutral-200 bg-white shadow-lg overflow-hidden">
            <div className="px-3 py-2.5 border-b border-neutral-100">
              <p className="text-sm font-medium text-neutral-900">Admin User</p>
              <p className="text-xs text-neutral-400 mt-0.5">admin@example.com</p>
            </div>
            <div className="p-1">
              <Link
                href="/dashboard/settings"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5 px-2.5 py-2 rounded-md text-sm text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 transition-colors"
              >
                <Settings size={14} className="shrink-0" />
                Settings
              </Link>
              <button
                onClick={() => { setOpen(false); onSignOut(); }}
                className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-sm text-neutral-600 hover:bg-red-50 hover:text-red-600 transition-colors"
              >
                <LogOut size={14} className="shrink-0" />
                Sign out
              </button>
            </div>
          </div>
        </>
      )}

      {/* Trigger */}
      {collapsed ? (
        <Tooltip label="Admin User">
          <button
            onClick={() => setOpen((p) => !p)}
            className="flex w-full items-center justify-center rounded-md p-2 hover:bg-neutral-100 transition-colors"
          >
            <Avatar name="Admin User" size="sm" />
          </button>
        </Tooltip>
      ) : (
        <button
          onClick={() => setOpen((p) => !p)}
          className="flex w-full items-center gap-3 rounded-md px-3 py-2 hover:bg-neutral-100 transition-colors"
        >
          <Avatar name="Admin User" size="sm" />
          <div className="flex-1 min-w-0 text-left">
            <p className="text-sm font-medium text-neutral-900 truncate leading-none">Admin User</p>
            <p className="text-xs text-neutral-400 mt-0.5 truncate">admin@example.com</p>
          </div>
          <ChevronRight
            size={13}
            className={`text-neutral-400 shrink-0 transition-transform duration-200 ${open ? "-rotate-90" : "rotate-90"}`}
          />
        </button>
      )}
    </div>
  );
}

// ─── Mobile nav content (reused in drawer) ────────────────────
function MobileNavContent({ onClose }: { onClose: () => void }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleSignOut = () => {
    document.cookie = "auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    onClose();
    router.push("/login");
  };

  return (
    <div className="flex flex-col h-full">
      <div className="h-16 flex items-center justify-between border-b border-neutral-200 px-4 shrink-0">
        <span className="text-base font-semibold tracking-tight text-neutral-900">DesignComponent</span>
        <button
          onClick={onClose}
          aria-label="Close navigation"
          className="flex items-center justify-center h-9 w-9 rounded-md text-neutral-400 hover:bg-neutral-100 hover:text-neutral-900 transition-colors"
        >
          <X size={15} />
        </button>
      </div>
      <nav className="flex-1 min-h-0 overflow-y-auto px-2 py-4 space-y-5">
        {navGroups.map((group) => (
          <div key={group.label}>
            <p className="px-3 mb-1 text-[10px] font-semibold uppercase tracking-widest text-neutral-400">
              {group.label}
            </p>
            <div className="space-y-0.5">
              {group.items.map((item) =>
                item.children ? (
                  <CollapsibleItem
                    key={item.name}
                    item={item}
                    pathname={pathname}
                    collapsed={false}
                    onNavigate={onClose}
                  />
                ) : (
                  <NavLink
                    key={item.name}
                    href={item.href!}
                    icon={item.icon}
                    name={item.name}
                    active={pathname === item.href}
                    collapsed={false}
                    onClick={onClose}
                  />
                )
              )}
            </div>
          </div>
        ))}
      </nav>
      <div className="px-2 pb-4 border-t border-neutral-200 pt-3 shrink-0">
        <UserProfile collapsed={false} onSignOut={handleSignOut} />
      </div>
    </div>
  );
}

// ─── Main Sidebar ──────────────────────────────────────────────
export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const { open: mobileOpen, setOpen: setMobileOpen } = useMobileNav();
  const [drawerMounted, setDrawerMounted] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);

  useEffect(() => {
    if (mobileOpen) {
      setDrawerMounted(true);
    } else {
      setDrawerVisible(false);
      const t = setTimeout(() => setDrawerMounted(false), 300);
      return () => clearTimeout(t);
    }
  }, [mobileOpen]);

  useEffect(() => {
    if (!drawerMounted) return;
    const t = setTimeout(() => setDrawerVisible(true), 16);
    return () => clearTimeout(t);
  }, [drawerMounted]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname, setMobileOpen]);

  const handleSignOut = () => {
    document.cookie = "auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    router.push("/login");
  };

  return (
    <>
      {/* Mobile drawer */}
      {drawerMounted && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${drawerVisible ? "opacity-100" : "opacity-0"}`}
            onClick={() => setMobileOpen(false)}
          />
          <aside
            className={`relative w-72 max-w-[85vw] bg-white h-full flex flex-col shadow-xl transition-transform duration-300 ease-in-out ${drawerVisible ? "translate-x-0" : "-translate-x-full"}`}
          >
            <MobileNavContent onClose={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}

    <aside
      className={`${
        collapsed ? "w-16" : "w-64"
      } hidden md:flex flex-col border-r border-neutral-200 bg-white h-screen sticky top-0 transition-all duration-200 overflow-hidden shrink-0`}
    >
      {/* Logo + collapse toggle */}
      <div className="h-16 flex items-center justify-between border-b border-neutral-200 shrink-0 px-3">
        {!collapsed && (
          <span className="px-2 text-base font-semibold tracking-tight text-neutral-900 truncate">
            DesignComponent
          </span>
        )}
        <button
          onClick={() => setCollapsed((p) => !p)}
          className={`flex items-center justify-center p-2 rounded-md text-neutral-400 hover:bg-neutral-100 hover:text-neutral-900 transition-colors shrink-0 ${
            collapsed ? "w-full" : "ml-auto"
          }`}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <PanelLeft size={15} className={`transition-transform duration-200 ${collapsed ? "rotate-180" : ""}`} />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 min-h-0 overflow-y-auto px-2 py-4 space-y-5">
        {navGroups.map((group) => (
          <div key={group.label}>
            {!collapsed && (
              <p className="px-3 mb-1 text-[10px] font-semibold uppercase tracking-widest text-neutral-400">
                {group.label}
              </p>
            )}
            <div className="space-y-0.5">
              {group.items.map((item) =>
                item.children ? (
                  <CollapsibleItem
                    key={item.name}
                    item={item}
                    pathname={pathname}
                    collapsed={collapsed}
                  />
                ) : (
                  <NavLink
                    key={item.name}
                    href={item.href!}
                    icon={item.icon}
                    name={item.name}
                    active={pathname === item.href}
                    collapsed={collapsed}
                  />
                )
              )}
            </div>
          </div>
        ))}
      </nav>

      {/* User profile */}
      <div className="px-2 pb-4 border-t border-neutral-200 pt-3 shrink-0">
        <UserProfile collapsed={collapsed} onSignOut={handleSignOut} />
      </div>
    </aside>
    </>
  );
}
