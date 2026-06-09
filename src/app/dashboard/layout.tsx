import React from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { MobileNavProvider } from "@/components/layout/MobileNavContext";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <MobileNavProvider>
      <div className="flex fixed inset-0 overflow-hidden bg-neutral-50">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <Header />
          <main className="flex-1 min-h-0 overflow-y-auto overscroll-none">
            {children}
          </main>
        </div>
      </div>
    </MobileNavProvider>
  );
}
