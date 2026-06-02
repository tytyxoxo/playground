import React from "react";
import Link from "next/link";
import { Badge } from "@/components/ui";
import { ArrowRight, Database, Globe, LayoutDashboard, Inbox, Columns3, Settings, GraduationCap } from "lucide-react";

interface Template {
  name: string;
  description: string;
  href: string;
  tags: string[];
  icon: React.ElementType;
  preview: React.ReactNode;
}

// ─── Mini preview art ────────────────────────────────────────────
function DashboardPreview() {
  return (
    <div className="w-full h-full bg-neutral-50 p-3 flex flex-col gap-2">
      <div className="flex gap-1.5">
        {[60, 45, 55, 50].map((w, i) => (
          <div key={i} className="flex-1 bg-white rounded border border-neutral-100 p-1.5">
            <div className="h-1 bg-neutral-200 rounded mb-1" style={{ width: `${w}%` }} />
            <div className="h-3 bg-neutral-800 rounded" />
          </div>
        ))}
      </div>
      <div className="bg-white rounded border border-neutral-100 p-2 flex-1">
        <div className="h-1.5 bg-neutral-200 rounded w-1/3 mb-2" />
        <div className="space-y-1">
          {[100, 60, 80, 45, 70].map((w, i) => (
            <div key={i} className="h-1.5 bg-neutral-100 rounded" style={{ width: `${w}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function CrudPreview() {
  return (
    <div className="w-full h-full bg-neutral-50 p-3 flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <div className="h-5 bg-neutral-200 rounded w-2/5" />
        <div className="h-5 bg-neutral-900 rounded w-1/4" />
      </div>
      <div className="flex gap-1.5">
        <div className="h-4 bg-white border border-neutral-200 rounded flex-1" />
        <div className="h-4 bg-white border border-neutral-200 rounded w-1/3" />
      </div>
      <div className="bg-white rounded border border-neutral-100 overflow-hidden flex-1">
        <div className="h-4 bg-neutral-50 border-b border-neutral-100 flex items-center px-2 gap-2">
          {["30%", "20%", "20%", "15%"].map((w, i) => (
            <div key={i} className="h-1.5 bg-neutral-200 rounded" style={{ width: w }} />
          ))}
        </div>
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-5 border-b border-neutral-50 flex items-center px-2 gap-2">
            {["30%", "20%", "20%", "15%"].map((w, j) => (
              <div key={j} className="h-1.5 bg-neutral-100 rounded" style={{ width: w }} />
            ))}
          </div>
        ))}
      </div>
      <div className="flex justify-center gap-1">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className={`h-3 w-4 rounded text-[6px] flex items-center justify-center ${i === 2 ? "bg-neutral-900" : "bg-neutral-200"}`} />
        ))}
      </div>
    </div>
  );
}

function LandingPreview() {
  return (
    <div className="w-full h-full bg-white p-3 flex flex-col gap-2">
      <div className="flex items-center justify-between mb-1">
        <div className="h-2 bg-neutral-900 rounded w-1/4" />
        <div className="flex gap-1.5">
          {[1, 2, 3].map((i) => <div key={i} className="h-1.5 bg-neutral-200 rounded w-6" />)}
          <div className="h-4 bg-neutral-900 rounded w-10" />
        </div>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center gap-1.5 py-2">
        <div className="h-1.5 bg-neutral-800 rounded w-2/3" />
        <div className="h-1.5 bg-neutral-800 rounded w-1/2" />
        <div className="h-1 bg-neutral-300 rounded w-2/5 mt-0.5" />
        <div className="flex gap-1.5 mt-1">
          <div className="h-4 bg-neutral-900 rounded w-14" />
          <div className="h-4 bg-white border border-neutral-200 rounded w-14" />
        </div>
      </div>
      <div className="flex gap-2">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex-1 bg-neutral-50 border border-neutral-100 rounded p-1.5">
            <div className="h-3 w-3 bg-neutral-200 rounded mb-1" />
            <div className="h-1 bg-neutral-300 rounded w-3/4 mb-0.5" />
            <div className="h-1 bg-neutral-200 rounded w-full" />
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Mini preview art (new templates) ───────────────────────────
function InboxPreview() {
  return (
    <div className="w-full h-full bg-white p-3 flex flex-col gap-2">
      <div className="flex items-center justify-between mb-1">
        <div className="h-2 bg-neutral-800 rounded w-1/4" />
        <div className="h-5 bg-neutral-900 rounded w-1/5" />
      </div>
      <div className="h-4 bg-neutral-100 border border-neutral-200 rounded" />
      <div className="flex gap-3 border-b border-neutral-100 pb-1.5">
        {["All 12", "Unread 4", "Starred"].map((t, i) => (
          <div key={i} className={`h-1.5 rounded w-10 ${i === 0 ? "bg-neutral-900" : "bg-neutral-200"}`} />
        ))}
      </div>
      {[false, false, true, true].map((read, i) => (
        <div key={i} className={`flex items-center gap-2 py-1.5 border-b border-neutral-50 ${!read ? "bg-blue-50/40" : ""} rounded px-1`}>
          <div className="h-3.5 w-3.5 rounded-full bg-neutral-200 shrink-0" />
          <div className="flex-1 min-w-0">
            <div className={`h-1.5 rounded mb-1 ${!read ? "bg-neutral-700 w-2/5" : "bg-neutral-300 w-1/3"}`} />
            <div className="h-1 bg-neutral-100 rounded w-3/4" />
          </div>
          <div className="h-1 bg-neutral-200 rounded w-8 shrink-0" />
        </div>
      ))}
    </div>
  );
}

function KanbanPreview() {
  const cols = [
    { color: "bg-neutral-400", cards: [80, 60] },
    { color: "bg-blue-500",    cards: [70, 90, 50] },
    { color: "bg-amber-500",   cards: [65] },
    { color: "bg-emerald-500", cards: [75, 55, 85] },
  ];
  return (
    <div className="w-full h-full bg-neutral-50 p-3 flex gap-2">
      {cols.map((col, i) => (
        <div key={i} className="flex-1 flex flex-col gap-1.5">
          <div className="flex items-center gap-1 mb-0.5">
            <div className={`h-1.5 w-1.5 rounded-full ${col.color}`} />
            <div className="h-1.5 bg-neutral-300 rounded flex-1" />
          </div>
          {col.cards.map((w, j) => (
            <div key={j} className="bg-white border border-neutral-100 rounded p-1.5">
              <div className="h-1.5 bg-neutral-200 rounded mb-1" style={{ width: `${w}%` }} />
              <div className="h-1 bg-neutral-100 rounded w-full" />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function LearningCoursePreview() {
  const chapters = [
    { title: "Getting Started", lessons: 4, done: 3 },
    { title: "Foundations",     lessons: 5, done: 0 },
    { title: "Advanced",        lessons: 4, done: 0 },
  ];
  return (
    <div className="w-full h-full bg-neutral-50 flex overflow-hidden">
      {/* Sidebar */}
      <div className="w-20 bg-white border-r border-neutral-100 p-2 flex flex-col gap-1 shrink-0">
        <div className="h-4 bg-indigo-100 rounded mb-1.5" />
        {chapters.map((ch, i) => (
          <div key={i} className="space-y-0.5">
            <div className="h-1.5 bg-neutral-300 rounded w-3/4 ml-1" />
            {Array.from({ length: ch.lessons }).map((_, j) => (
              <div key={j} className={`flex items-center gap-1 px-1 py-0.5 rounded ${i === 1 && j === 0 ? "bg-indigo-50" : ""}`}>
                <div className={`h-1.5 w-1.5 rounded-full shrink-0 ${j < ch.done ? "bg-emerald-400" : i > 0 && ch.done === 0 ? "bg-neutral-200" : "bg-neutral-300"}`} />
                <div className={`h-1 rounded flex-1 ${j < ch.done ? "bg-neutral-200 line-through" : "bg-neutral-200"}`} />
              </div>
            ))}
          </div>
        ))}
      </div>
      {/* Main */}
      <div className="flex-1 p-2.5 flex flex-col gap-2 min-w-0">
        <div className="bg-neutral-800 rounded-lg aspect-video w-full flex items-center justify-center">
          <div className="h-5 w-5 rounded-full bg-white/10 flex items-center justify-center">
            <div className="h-0 w-0 border-t-4 border-b-4 border-l-[7px] border-t-transparent border-b-transparent border-l-white/60 ml-0.5" />
          </div>
        </div>
        <div className="h-1.5 bg-neutral-700 rounded w-3/4" />
        <div className="flex gap-1">
          {["Overview","Resources","Q&A","Notes"].map((t, i) => (
            <div key={i} className={`h-3 rounded px-1.5 flex items-center ${i === 0 ? "bg-indigo-500" : "bg-neutral-100"}`}>
              <div className={`h-1 rounded ${i === 0 ? "bg-white/70 w-6" : "bg-neutral-300 w-5"}`} />
            </div>
          ))}
        </div>
        <div className="space-y-1 flex-1">
          {[100,75,90].map((w,i) => (
            <div key={i} className="h-1 bg-neutral-200 rounded" style={{ width: `${w}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function SettingsPreview() {
  return (
    <div className="w-full h-full bg-white p-3 flex gap-3">
      <div className="flex flex-col gap-1 w-14 shrink-0">
        {["Profile", "Notifs", "Security", "Appear"].map((t, i) => (
          <div key={i} className={`h-5 rounded px-1.5 flex items-center ${i === 0 ? "bg-neutral-900" : "bg-neutral-50"}`}>
            <div className={`h-1.5 rounded w-full ${i === 0 ? "bg-white/70" : "bg-neutral-300"}`} />
          </div>
        ))}
      </div>
      <div className="flex-1 flex flex-col gap-2">
        <div className="flex items-center gap-2 border-b border-neutral-100 pb-2">
          <div className="h-7 w-7 rounded-full bg-neutral-200 shrink-0" />
          <div>
            <div className="h-1.5 bg-neutral-700 rounded w-16 mb-1" />
            <div className="h-1 bg-neutral-300 rounded w-12" />
          </div>
        </div>
        {[["Name", "60%"], ["Email", "80%"], ["Bio", "100%"]].map(([, w], i) => (
          <div key={i}>
            <div className="h-1 bg-neutral-300 rounded w-1/4 mb-1" />
            <div className="h-4 bg-neutral-100 border border-neutral-200 rounded" style={{ width: w }} />
          </div>
        ))}
        <div className="flex justify-end mt-auto">
          <div className="h-4 bg-neutral-900 rounded w-14" />
        </div>
      </div>
    </div>
  );
}

// ─── Template data ───────────────────────────────────────────────
const templates: Template[] = [
  {
    name: "SaaS Dashboard",
    description: "Overview with stat cards, recent transactions table, and trend indicators. Ready to connect to a real API.",
    href: "/dashboard",
    icon: LayoutDashboard,
    tags: ["Dashboard", "Table", "Charts"],
    preview: <DashboardPreview />,
  },
  {
    name: "CRUD Admin",
    description: "Full data management page with search, filters, sortable table, pagination, and add/edit modal.",
    href: "/dashboard/templates/crud",
    icon: Database,
    tags: ["Table", "Modal", "Pagination", "Form"],
    preview: <CrudPreview />,
  },
  {
    name: "Landing Page",
    description: "Marketing landing page with hero, feature grid, social proof stats, pricing tiers, and CTA section.",
    href: "/dashboard/templates/landing",
    icon: Globe,
    tags: ["Marketing", "Pricing", "Hero"],
    preview: <LandingPreview />,
  },
  {
    name: "Inbox",
    description: "Email client layout with tabbed views, starred messages, bulk selection, and compose modal.",
    href: "/dashboard/templates/inbox",
    icon: Inbox,
    tags: ["Tabs", "Modal", "Pagination", "Badge"],
    preview: <InboxPreview />,
  },
  {
    name: "Sprint Board",
    description: "Sprint board with 4 status columns, priority badges, assignee avatars, and add-task modal.",
    href: "/dashboard/templates/sprint_board",
    icon: Columns3,
    tags: ["Card", "Modal", "Badge", "Progress"],
    preview: <KanbanPreview />,
  },
  {
    name: "Settings",
    description: "Account settings page with profile, notifications, security, and appearance panels.",
    href: "/dashboard/templates/settings",
    icon: Settings,
    tags: ["Form", "Toggle", "Select", "Radio"],
    preview: <SettingsPreview />,
  },
  {
    name: "Learning Course",
    description: "Online course player with chapter sidebar, video player, progress tracking, Q&A, and notes panel.",
    href: "/dashboard/templates/learning_course",
    icon: GraduationCap,
    tags: ["Video", "Progress", "Tabs", "Avatar"],
    preview: <LearningCoursePreview />,
  },
];

// ─── Page ────────────────────────────────────────────────────────
export default function TemplatesPage() {
  return (
    <div className="p-6 md:p-8">
      <div className="mb-8">
        <h1 className="text-xl font-semibold tracking-tight text-neutral-900">Templates</h1>
        <p className="text-sm text-neutral-500 mt-0.5">
          Production-ready page layouts built entirely with DesignComponent. Copy, paste, customise.
        </p>
      </div>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">
        {templates.map((t) => {
          const Icon = t.icon;
          return (
            <div key={t.name} className="group rounded-xl border border-neutral-200 bg-white overflow-hidden hover:shadow-md transition-shadow">
              {/* Preview */}
              <div className="h-44 border-b border-neutral-100 overflow-hidden">
                {t.preview}
              </div>

              {/* Info */}
              <div className="p-4">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2">
                    <div className="h-7 w-7 rounded-md bg-neutral-100 flex items-center justify-center shrink-0">
                      <Icon size={14} className="text-neutral-600" />
                    </div>
                    <h2 className="text-sm font-semibold text-neutral-900">{t.name}</h2>
                  </div>
                </div>

                <p className="text-xs text-neutral-500 leading-relaxed mb-3">{t.description}</p>

                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-1">
                    {t.tags.map((tag) => (
                      <Badge key={tag} variant="neutral">{tag}</Badge>
                    ))}
                  </div>
                  <Link
                    href={t.href}
                    className="inline-flex items-center gap-1 text-xs font-medium text-neutral-900 hover:underline shrink-0 ml-2"
                  >
                    Preview
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
