"use client";

import React from "react";
import { Bell, Menu, Search } from "lucide-react";
import { Avatar } from "@/components/ui";
import { usePathname } from "next/navigation";
import { useCommandPalette } from "./CommandPalette";
import { useMobileNav } from "./MobileNavContext";

const routeLabels: Record<string, string> = {
  "/dashboard": "Overview",
  "/dashboard/users": "Users",
  "/dashboard/analytics": "Analytics",
  "/dashboard/reports": "Reports",
  "/dashboard/settings": "App Setting",
  "/dashboard/playground": "Playground",
  "/dashboard/templates": "Templates",
  "/dashboard/templates/crud": "CRUD Admin",
  "/dashboard/templates/landing": "Landing Page",
  "/dashboard/templates/inbox": "Inbox",
  "/dashboard/templates/sprint_board": "Sprint Board",
  "/dashboard/templates/settings": "Template Setting",
  "/dashboard/templates/learning_course": "Learning Course",
};

export function Header() {
  const pathname = usePathname();
  const pageLabel = routeLabels[pathname] ?? "Dashboard";
  const { setOpen, portal } = useCommandPalette();
  const { setOpen: setMobileNavOpen } = useMobileNav();

  return (
    <header className="h-16 border-b border-neutral-200 bg-white flex items-center justify-between px-6 sticky top-0 z-10">
      {portal}

      {/* Mobile: hamburger + logo */}
      <div className="flex items-center gap-3 md:hidden">
        <button
          onClick={() => setMobileNavOpen(true)}
          aria-label="Open navigation"
          className="flex items-center justify-center h-9 w-9 rounded-md text-neutral-500 hover:bg-neutral-100 transition-colors"
        >
          <Menu size={18} />
        </button>
        <span className="text-base font-semibold tracking-tight text-neutral-900">DesignComponent</span>
      </div>

      {/* Breadcrumb + Search trigger */}
      <div className="hidden md:flex flex-1 items-center gap-6">
        <p className="text-sm text-neutral-400">
          Dashboard{" "}
          <span className="text-neutral-300 mx-1">/</span>
          <span className="text-neutral-900 font-medium">{pageLabel}</span>
        </p>
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 max-w-xs w-full pl-3 pr-2 py-1.5 text-sm bg-neutral-100 border border-transparent rounded-md text-neutral-400 hover:bg-neutral-200 hover:border-neutral-200 transition-colors text-left"
        >
          <Search size={14} className="shrink-0" />
          <span className="flex-1">Search…</span>
          <kbd className="hidden lg:inline-flex items-center gap-0.5 rounded border border-neutral-300 bg-white px-1.5 py-0.5 text-[10px] font-mono text-neutral-400">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-3">
        <button
          aria-label="Notifications"
          className="relative h-9 w-9 flex items-center justify-center rounded-md text-neutral-500 hover:bg-neutral-100 transition-colors"
        >
          <Bell size={17} />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
        </button>
        <div className="h-6 w-px bg-neutral-200" />
        <div className="flex items-center gap-2.5 cursor-pointer">
          <Avatar name="Admin User" size="sm" />
          <div className="hidden md:block">
            <p className="text-sm font-medium text-neutral-900 leading-none">Admin User</p>
            <p className="text-xs text-neutral-400 mt-0.5">admin@example.com</p>
          </div>
        </div>
      </div>
    </header>
  );
}
