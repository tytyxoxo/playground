"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import {
  Badge,
  Button,
  Input,
  Textarea,
  Select,
  Modal,
  Avatar,
  Progress,
  Card,
  CardContent,
} from "@/components/ui";
import { useToast, Toaster } from "@/components/ui";
import {
  Plus,
  MoreHorizontal,
  Pencil,
  Trash2,
  Check,
  Search,
  X,
  ArrowDownUp,
  ChevronDown,
  AlignLeft,
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────
type Priority = "low" | "medium" | "high";
type ColumnId = "todo" | "inprogress" | "review" | "rejected" | "done";

interface SubTask {
  id: number;
  title: string;
  done: boolean;
  description?: string;
}

interface Task {
  id: number;
  title: string;
  description: string;
  priority: Priority;
  assignee: string;
  column: ColumnId;
  tags: string[];
  subtasks: SubTask[];
}

function calcProgress(subtasks: SubTask[]): number | undefined {
  if (!subtasks.length) return undefined;
  return Math.round(
    (subtasks.filter((s) => s.done).length / subtasks.length) * 100,
  );
}

// ─── Config ───────────────────────────────────────────────────────
const COLUMNS: {
  id: ColumnId;
  label: string;
  dot: string;
  ring: string;
  accent: string;
  headerBg: string;
  badge: "neutral" | "info" | "warning" | "danger" | "success";
}[] = [
  {
    id: "todo",
    label: "To Do",
    dot: "bg-slate-400",
    ring: "ring-slate-300",
    accent: "bg-slate-400",
    headerBg: "bg-slate-200/50 dark:bg-slate-800/50",
    badge: "neutral",
  },
  {
    id: "inprogress",
    label: "In Progress",
    dot: "bg-blue-500",
    ring: "ring-blue-300",
    accent: "bg-blue-500",
    headerBg: "bg-blue-200/40 dark:bg-blue-900/40",
    badge: "info",
  },
  {
    id: "review",
    label: "In Review",
    dot: "bg-violet-500",
    ring: "ring-violet-300",
    accent: "bg-violet-500",
    headerBg: "bg-violet-200/40 dark:bg-violet-900/40",
    badge: "info",
  },
  {
    id: "rejected",
    label: "Rejected",
    dot: "bg-red-400",
    ring: "ring-red-200",
    accent: "bg-red-400",
    headerBg: "bg-red-200/40 dark:bg-red-900/40",
    badge: "danger",
  },
  {
    id: "done",
    label: "Done",
    dot: "bg-emerald-500",
    ring: "ring-emerald-300",
    accent: "bg-emerald-500",
    headerBg: "bg-emerald-200/40 dark:bg-emerald-900/40",
    badge: "success",
  },
];

const PRIORITY_META: Record<
  Priority,
  {
    badge: "neutral" | "warning" | "danger";
    border: string;
    dot: string;
    label: string;
  }
> = {
  high: {
    badge: "danger",
    border: "border-l-red-400",
    dot: "bg-red-400",
    label: "High",
  },
  medium: {
    badge: "warning",
    border: "border-l-amber-400",
    dot: "bg-amber-400",
    label: "Medium",
  },
  low: {
    badge: "neutral",
    border: "border-l-slate-200 dark:border-l-slate-600",
    dot: "bg-slate-300",
    label: "Low",
  },
};

const PRIORITY_OPTIONS = [
  { label: "Low", value: "low" },
  { label: "Medium", value: "medium" },
  { label: "High", value: "high" },
];

const COLUMN_OPTIONS = COLUMNS.map((c) => ({ label: c.label, value: c.id }));

const PRIORITY_RANK: Record<Priority, number> = { high: 0, medium: 1, low: 2 };

// ─── Seed ─────────────────────────────────────────────────────────
const INITIAL: Task[] = [
  {
    id: 1,
    title: "Design new onboarding flow",
    description:
      "Create wireframes and final designs for the 3-step onboarding",
    priority: "high",
    assignee: "Alice Johnson",
    column: "todo",
    tags: ["Design", "UX"],
    subtasks: [],
  },
  {
    id: 2,
    title: "Write API docs",
    description: "Document all REST endpoints in OpenAPI format",
    priority: "medium",
    assignee: "Bob Smith",
    column: "todo",
    tags: ["Docs"],
    subtasks: [],
  },
  {
    id: 3,
    title: "Set up CI/CD pipeline",
    description: "Configure GitHub Actions for test, build, and deploy steps",
    priority: "high",
    assignee: "Carol White",
    column: "todo",
    tags: ["DevOps"],
    subtasks: [
      {
        id: 101,
        title: "Create workflow file",
        done: true,
        description:
          "Add .github/workflows/ci.yml with trigger on push and pull_request to main.",
      },
      {
        id: 102,
        title: "Configure test step",
        done: false,
        description:
          "Run `npm test` with coverage flag. Fail the job if coverage drops below 80%.",
      },
      {
        id: 103,
        title: "Add deploy to staging",
        done: false,
        description:
          "Deploy to staging only on merge to main. Use the existing Railway token stored in GitHub secrets.",
      },
    ],
  },
  {
    id: 4,
    title: "Refactor auth middleware",
    description: "Move to JWT + refresh token pattern for better security",
    priority: "medium",
    assignee: "David Lee",
    column: "inprogress",
    tags: ["Backend"],
    subtasks: [
      {
        id: 201,
        title: "Remove legacy session logic",
        done: true,
        description:
          "Delete session store initialisation in server.ts and remove the express-session dependency.",
      },
      { id: 202, title: "Implement JWT issuance", done: true },
      {
        id: 203,
        title: "Add refresh token endpoint",
        done: false,
        description:
          "POST /auth/refresh — validate the refresh token from httpOnly cookie, issue a new access token (15 min expiry) and rotate the refresh token.",
      },
      { id: 204, title: "Update middleware chain", done: false },
      {
        id: 205,
        title: "Write unit tests",
        done: false,
        description:
          "Cover: valid login, expired access token, invalid refresh token, token rotation. Use Jest + supertest.",
      },
    ],
  },
  {
    id: 5,
    title: "Build dashboard charts",
    description: "Implement line chart, donut chart, and sparklines",
    priority: "high",
    assignee: "Eve Martinez",
    column: "inprogress",
    tags: ["Frontend"],
    subtasks: [
      {
        id: 301,
        title: "Set up chart library",
        done: true,
        description:
          "Install Recharts. Wrap in a ChartProvider so all charts share a consistent theme and colour tokens.",
      },
      { id: 302, title: "Line chart component", done: true },
      { id: 303, title: "Donut chart component", done: true },
      {
        id: 304,
        title: "Sparkline component",
        done: false,
        description:
          "Inline 60px-tall sparkline for KPI cards. No axes, no tooltip — just the trend line with a fill gradient.",
      },
    ],
  },
  {
    id: 6,
    title: "Mobile responsive layout",
    description: "Ensure all pages work on screens below 640px",
    priority: "low",
    assignee: "Frank Brown",
    column: "inprogress",
    tags: ["Frontend"],
    subtasks: [
      { id: 401, title: "Audit breakpoints", done: true },
      { id: 402, title: "Fix nav overflow", done: false },
      { id: 403, title: "Fix table scroll", done: false },
      { id: 404, title: "Fix modal layout on mobile", done: false },
      { id: 405, title: "QA on physical device", done: false },
    ],
  },
  {
    id: 7,
    title: "User permissions PR review",
    description: "Review PR #203 — role-based access control implementation",
    priority: "high",
    assignee: "Grace Kim",
    column: "review",
    tags: ["Backend", "Security"],
    subtasks: [],
  },
  {
    id: 8,
    title: "Typography token audit",
    description: "Verify all font sizes and weights match the design spec",
    priority: "low",
    assignee: "Henry Park",
    column: "review",
    tags: ["Design"],
    subtasks: [
      {
        id: 501,
        title: "Audit heading sizes",
        done: true,
        description:
          "Compare h1–h4 rendered px values against Figma spec. Document any discrepancies in a table.",
      },
      { id: 502, title: "Audit body / caption", done: true },
      {
        id: 503,
        title: "Audit font-weight tokens",
        done: false,
        description:
          "Check that --fw-regular, --fw-medium, --fw-semibold, --fw-bold map to the correct numeric values in both the CSS variables and the Tailwind config.",
      },
    ],
  },
  {
    id: 9,
    title: "Legacy payment gateway",
    description: "Old Stripe v2 integration needs full replacement — too risky",
    priority: "high",
    assignee: "Jake Wilson",
    column: "rejected",
    tags: ["Backend", "Finance"],
    subtasks: [],
  },
  {
    id: 10,
    title: "IE11 compatibility",
    description: "Support dropped by internal decision — not worth the effort",
    priority: "low",
    assignee: "Frank Brown",
    column: "rejected",
    tags: ["Frontend"],
    subtasks: [],
  },
  {
    id: 11,
    title: "Launch email templates",
    description: "Welcome, reset password, and invoice notification emails",
    priority: "medium",
    assignee: "Isla Thompson",
    column: "done",
    tags: ["Marketing"],
    subtasks: [],
  },
  {
    id: 12,
    title: "Stripe integration",
    description: "Connect billing to Stripe Checkout and webhook handling",
    priority: "high",
    assignee: "Jake Wilson",
    column: "done",
    tags: ["Backend", "Finance"],
    subtasks: [],
  },
  {
    id: 13,
    title: "Accessibility audit",
    description: "Run axe-core, fix contrast and ARIA issues across all pages",
    priority: "medium",
    assignee: "Kate Anderson",
    column: "done",
    tags: ["A11y"],
    subtasks: [],
  },
  {
    id: 14,
    title: "Update privacy policy",
    description: "Reflect new data retention policy changes in legal text",
    priority: "low",
    assignee: "Liam Nguyen",
    column: "done",
    tags: ["Legal"],
    subtasks: [],
  },
];

// ─── Tag Input ────────────────────────────────────────────────────
function TagInput({
  tags,
  onChange,
}: {
  tags: string[];
  onChange: (t: string[]) => void;
}) {
  const [input, setInput] = useState("");
  const add = () => {
    const t = input.trim();
    if (t && !tags.includes(t)) onChange([...tags, t]);
    setInput("");
  };
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-neutral-700">Tags</label>
      <div className="flex gap-2">
        <input
          className="flex-1 px-3 py-2 text-sm transition-colors border rounded-lg outline-none border-neutral-200 focus:border-neutral-400 bg-neutral-50"
          placeholder="Type and press Enter…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              add();
            }
          }}
        />
        <Button type="button" variant="outline" size="sm" onClick={add}>
          Add
        </Button>
      </div>
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 rounded-full bg-neutral-100 border border-neutral-200 px-2.5 py-0.5 text-xs font-medium text-neutral-600"
            >
              {tag}
              <button
                type="button"
                onClick={() => onChange(tags.filter((t) => t !== tag))}
                className="leading-none text-neutral-400 hover:text-neutral-700 ml-0.5"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── SubTask Editor ───────────────────────────────────────────────
let nextSubId = 600;

function SubTaskEditor({
  subtasks,
  onChange,
}: {
  subtasks: SubTask[];
  onChange: (v: SubTask[]) => void;
}) {
  const [input, setInput] = useState("");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const add = () => {
    const t = input.trim();
    if (!t) return;
    onChange([...subtasks, { id: nextSubId++, title: t, done: false }]);
    setInput("");
  };

  const update = (id: number, patch: Partial<SubTask>) =>
    onChange(subtasks.map((x) => (x.id === id ? { ...x, ...patch } : x)));

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="block text-sm font-medium text-neutral-700">
          Sub-tasks
        </label>
        {subtasks.length > 0 && (
          <span className="text-xs text-neutral-400 tabular-nums">
            {subtasks.filter((s) => s.done).length}/{subtasks.length} done
          </span>
        )}
      </div>
      {subtasks.length > 0 && (
        <ul className="p-2 space-y-1 border rounded-lg bg-neutral-50 border-neutral-200">
          {subtasks.map((s) => (
            <li key={s.id} className="group/sub">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => update(s.id, { done: !s.done })}
                  className={`shrink-0 h-4 w-4 rounded border-[1.5px] transition-all flex items-center justify-center ${
                    s.done
                      ? "bg-emerald-500 border-emerald-500"
                      : "border-neutral-300 hover:border-neutral-500 bg-white"
                  }`}
                >
                  {s.done && (
                    <Check size={9} className="text-white" strokeWidth={3} />
                  )}
                </button>
                <span
                  className={`flex-1 text-sm ${s.done ? "line-through text-neutral-400" : "text-neutral-700"}`}
                >
                  {s.title}
                </span>
                <button
                  type="button"
                  title="Add description"
                  onClick={() =>
                    setExpandedId(expandedId === s.id ? null : s.id)
                  }
                  className={`transition-all flex items-center justify-center w-5 h-5 rounded text-neutral-400 hover:text-neutral-600 hover:bg-neutral-200 ${
                    expandedId === s.id || s.description
                      ? "opacity-100"
                      : "opacity-0 group-hover/sub:opacity-100"
                  }`}
                >
                  <ChevronDown
                    size={12}
                    className={`transition-transform ${expandedId === s.id ? "rotate-180" : ""}`}
                  />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onChange(subtasks.filter((x) => x.id !== s.id))
                  }
                  className="transition-opacity opacity-0 group-hover/sub:opacity-100 text-neutral-300 hover:text-red-500"
                >
                  <X size={12} />
                </button>
              </div>
              {expandedId === s.id && (
                <div className="mt-1.5 ml-6">
                  <textarea
                    rows={2}
                    className="w-full px-2.5 py-1.5 text-xs border border-neutral-200 rounded-md bg-white outline-none focus:border-neutral-400 transition-colors resize-none text-neutral-600 placeholder:text-neutral-400"
                    placeholder="Add description…"
                    value={s.description ?? ""}
                    onChange={(e) =>
                      update(s.id, { description: e.target.value || undefined })
                    }
                  />
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
      <div className="flex gap-2">
        <input
          className="flex-1 px-3 py-2 text-sm transition-colors border rounded-lg outline-none border-neutral-200 focus:border-neutral-400 bg-neutral-50"
          placeholder="Add sub-task and press Enter…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              add();
            }
          }}
        />
        <Button type="button" variant="outline" size="sm" onClick={add}>
          Add
        </Button>
      </div>
    </div>
  );
}

// ─── SubTask Detail Modal ─────────────────────────────────────────
function SubTaskDetailModal({
  subtask,
  taskTitle,
  onClose,
  onEditTask,
}: {
  subtask: SubTask;
  taskTitle: string;
  onClose: () => void;
  onEditTask: () => void;
}) {
  return (
    <Modal
      open
      onClose={onClose}
      title={subtask.title}
      size="sm"
      footer={
        <div className="flex justify-between w-full gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              onClose();
              onEditTask();
            }}
          >
            <Pencil size={13} className="mr-1.5" /> Edit Task
          </Button>
          <Button variant="ghost" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        {/* Parent task reference */}
        <p className="text-xs text-neutral-400">
          Sub-task of{" "}
          <span className="font-medium text-neutral-600">{taskTitle}</span>
        </p>

        {/* Done status */}
        <div
          className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg border text-sm font-medium ${
            subtask.done
              ? "bg-emerald-50 border-emerald-200 text-emerald-700"
              : "bg-neutral-50 border-neutral-200 text-neutral-600"
          }`}
        >
          <span
            className={`shrink-0 h-4 w-4 rounded border-[1.5px] flex items-center justify-center ${
              subtask.done
                ? "bg-emerald-500 border-emerald-500"
                : "border-neutral-300 bg-white"
            }`}
          >
            {subtask.done && (
              <Check size={9} className="text-white" strokeWidth={3} />
            )}
          </span>
          {subtask.done ? "Completed" : "Not completed"}
        </div>

        {/* Description */}
        {subtask.description ? (
          <div className="space-y-1.5">
            <p className="text-xs font-medium tracking-wide uppercase text-neutral-500">
              Description
            </p>
            <p className="text-sm leading-relaxed whitespace-pre-wrap text-neutral-700">
              {subtask.description}
            </p>
          </div>
        ) : (
          <p className="text-sm italic text-neutral-400">
            No description — open Edit Task to add one.
          </p>
        )}
      </div>
    </Modal>
  );
}

// ─── Task Card ────────────────────────────────────────────────────
function TaskCard({
  task,
  onMove,
  onEdit,
  onDelete,
  onToggleSubtask,
  dragging,
  onDragStart,
  onDragEnd,
}: {
  task: Task;
  onMove: (id: number, col: ColumnId) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
  onToggleSubtask: (taskId: number, subId: number) => void;
  dragging: boolean;
  onDragStart: () => void;
  onDragEnd: () => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuPos, setMenuPos] = useState({ top: 0, left: 0 });
  const [subtaskModal, setSubtaskModal] = useState<SubTask | null>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const didDrag = useRef(false);

  const colMeta = COLUMNS.find((c) => c.id === task.column)!;
  const pm = PRIORITY_META[task.priority];
  const otherCols = COLUMNS.filter((c) => c.id !== task.column);
  const progress = calcProgress(task.subtasks);
  const doneCount = task.subtasks.filter((s) => s.done).length;
  const isRejected = task.column === "rejected";
  const isDone = task.column === "done";

  const openMenu = () => {
    if (btnRef.current) {
      const r = btnRef.current.getBoundingClientRect();
      setMenuPos({ top: r.bottom + 4, left: r.right - 160 });
    }
    setMenuOpen(true);
  };

  useEffect(() => {
    if (!menuOpen) return;
    const close = () => setMenuOpen(false);
    window.addEventListener("scroll", close, true);
    return () => window.removeEventListener("scroll", close, true);
  }, [menuOpen]);

  return (
    <Card
      draggable
      onDragStart={() => {
        didDrag.current = true;
        onDragStart();
      }}
      onDragEnd={() => {
        didDrag.current = false;
        onDragEnd();
      }}
      onClick={() => {
        if (!didDrag.current) onEdit(task);
        didDrag.current = false;
      }}
      className={[
        "group relative cursor-pointer select-none",
        "border-l-[3px] transition-all duration-150",
        pm.border,
        dragging
          ? "opacity-30 scale-95 shadow-2xl rotate-1"
          : "hover:shadow-md hover:ring-1 hover:ring-neutral-200",
        isRejected ? "opacity-60" : "",
      ].join(" ")}
    >
      <CardContent className="p-3.5">
        {/* Top: tags + menu */}
        <div className="flex items-start justify-between gap-2 mb-2.5">
          <div className="flex flex-wrap flex-1 min-w-0 gap-1">
            {task.tags.map((t) => (
              <span
                key={t}
                className="inline-flex items-center rounded-md bg-neutral-100 px-1.5 py-0.5 text-[10px] font-medium text-neutral-500 border border-neutral-200"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="shrink-0">
            <button
              ref={btnRef}
              onClick={(e) => {
                e.stopPropagation();
                openMenu();
              }}
              className="flex items-center justify-center w-6 h-6 transition-all rounded-md opacity-0 group-hover:opacity-100 text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100"
            >
              <MoreHorizontal size={14} />
            </button>
            {menuOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMenuOpen(false);
                  }}
                />
                <div
                  className="fixed z-50 bg-white border border-neutral-200 rounded-xl shadow-2xl overflow-hidden min-w-[160px] py-1"
                  style={{ top: menuPos.top, left: menuPos.left }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    onClick={() => {
                      onEdit(task);
                      setMenuOpen(false);
                    }}
                    className="flex items-center w-full gap-2.5 px-3 py-2 text-sm text-neutral-700 hover:bg-neutral-50 transition-colors"
                  >
                    <Pencil size={13} className="text-neutral-400" /> Edit task
                  </button>
                  <div className="h-px my-1 bg-neutral-100" />
                  <p className="px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-neutral-400">
                    Move to
                  </p>
                  {otherCols.map((col) => (
                    <button
                      key={col.id}
                      onClick={() => {
                        onMove(task.id, col.id);
                        setMenuOpen(false);
                      }}
                      className="flex items-center w-full gap-2.5 px-3 py-2 text-sm text-neutral-700 hover:bg-neutral-50 transition-colors"
                    >
                      <span
                        className={`h-2 w-2 rounded-full shrink-0 ${col.dot}`}
                      />
                      {col.label}
                    </button>
                  ))}
                  <div className="h-px my-1 bg-neutral-100" />
                  <button
                    onClick={() => {
                      onDelete(task.id);
                      setMenuOpen(false);
                    }}
                    className="flex items-center w-full gap-2.5 px-3 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors"
                  >
                    <Trash2 size={13} /> Delete
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Title */}
        <p
          className={`text-sm font-semibold leading-snug mb-1 ${isRejected || isDone ? "text-neutral-500" : "text-neutral-900"} ${isDone ? "line-through decoration-neutral-300" : ""}`}
        >
          {task.title}
        </p>
        <p className="mb-3 text-xs leading-relaxed text-neutral-400 line-clamp-2">
          {task.description}
        </p>

        {/* Sub-tasks */}
        {task.subtasks.length > 0 && (
          <div className="mb-3 space-y-1.5 bg-neutral-50 rounded-lg border border-neutral-100 p-2">
            <div className="flex items-center gap-2">
              <Progress value={progress!} size="sm" className="flex-1" />
              <span className="text-[10px] font-semibold text-neutral-500 shrink-0 tabular-nums">
                {doneCount}/{task.subtasks.length}
              </span>
            </div>
            <ul className="space-y-1">
              {task.subtasks.map((s) => (
                <li key={s.id} className="flex items-center gap-1.5 group/st">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleSubtask(task.id, s.id);
                    }}
                    className={`shrink-0 h-3.5 w-3.5 rounded border-[1.5px] transition-all flex items-center justify-center ${
                      s.done
                        ? "bg-emerald-500 border-emerald-500"
                        : "border-neutral-300 hover:border-neutral-500 bg-white"
                    }`}
                  >
                    {s.done && (
                      <Check size={8} className="text-white" strokeWidth={3} />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSubtaskModal(s);
                    }}
                    className={`flex-1 flex items-center gap-1 text-left text-[11px] leading-tight transition-colors ${
                      s.done
                        ? "line-through text-neutral-300"
                        : "text-neutral-600 hover:text-neutral-900"
                    }`}
                  >
                    <span className="truncate">{s.title}</span>
                    {s.description && (
                      <AlignLeft size={9} className="shrink-0 text-neutral-300" />
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
        {subtaskModal && (
          <div onClick={(e) => e.stopPropagation()}>
            <SubTaskDetailModal
              subtask={subtaskModal}
              taskTitle={task.title}
              onClose={() => setSubtaskModal(null)}
              onEditTask={() => onEdit(task)}
            />
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <Avatar name={task.assignee} size="xs" />
            <span className="text-xs truncate text-neutral-500">
              {task.assignee.split(" ")[0]}
            </span>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <span
              className={`inline-flex items-center gap-1 text-[10px] font-medium`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${pm.dot}`} />
              <span className="text-neutral-500">{pm.label}</span>
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Task Form Fields ─────────────────────────────────────────────
function TaskFormFields({
  title,
  setTitle,
  desc,
  setDesc,
  priority,
  setPriority,
  column,
  setColumn,
  assignee,
  setAssignee,
  tags,
  setTags,
  subtasks,
  setSubtasks,
}: {
  title: string;
  setTitle: (v: string) => void;
  desc: string;
  setDesc: (v: string) => void;
  priority: Priority;
  setPriority: (v: Priority) => void;
  column: ColumnId;
  setColumn: (v: ColumnId) => void;
  assignee: string;
  setAssignee: (v: string) => void;
  tags: string[];
  setTags: (v: string[]) => void;
  subtasks: SubTask[];
  setSubtasks: (v: SubTask[]) => void;
}) {
  return (
    <div className="space-y-4">
      <Input
        label="Title"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <Textarea
        label="Description"
        placeholder="What needs to be done?"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
        rows={3}
        className="resize-none"
      />
      <div className="grid grid-cols-3 gap-3">
        <Select
          label="Priority"
          options={PRIORITY_OPTIONS}
          value={priority}
          onChange={(v) => setPriority(v as Priority)}
        />
        <Select
          label="Status"
          options={COLUMN_OPTIONS}
          value={column}
          onChange={(v) => setColumn(v as ColumnId)}
        />
        <Input
          label="Assignee"
          placeholder="Name"
          value={assignee}
          onChange={(e) => setAssignee(e.target.value)}
        />
      </div>
      <TagInput tags={tags} onChange={setTags} />
      <div className="pt-3 border-t border-neutral-100">
        <SubTaskEditor subtasks={subtasks} onChange={setSubtasks} />
      </div>
    </div>
  );
}

// ─── Add Task Modal ───────────────────────────────────────────────
function AddTaskModal({
  open,
  onClose,
  onAdd,
  defaultColumn,
}: {
  open: boolean;
  onClose: () => void;
  onAdd: (task: Omit<Task, "id">) => void;
  defaultColumn: ColumnId;
}) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [assignee, setAssignee] = useState("");
  const [column, setColumn] = useState<ColumnId>(defaultColumn);
  const [tags, setTags] = useState<string[]>([]);
  const [subtasks, setSubtasks] = useState<SubTask[]>([]);

  const handleAdd = () => {
    if (!title.trim()) return;
    onAdd({
      title,
      description: desc,
      priority,
      assignee: assignee || "Unassigned",
      column,
      tags,
      subtasks,
    });
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="New Task"
      size="lg"
      footer={
        <div className="flex justify-end w-full gap-2">
          <Button variant="ghost" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button size="sm" onClick={handleAdd} disabled={!title.trim()}>
            Add Task
          </Button>
        </div>
      }
    >
      <TaskFormFields
        title={title}
        setTitle={setTitle}
        desc={desc}
        setDesc={setDesc}
        priority={priority}
        setPriority={setPriority}
        column={column}
        setColumn={setColumn}
        assignee={assignee}
        setAssignee={setAssignee}
        tags={tags}
        setTags={setTags}
        subtasks={subtasks}
        setSubtasks={setSubtasks}
      />
    </Modal>
  );
}

// ─── Edit Task Modal ──────────────────────────────────────────────
function EditTaskModal({
  task,
  onClose,
  onSave,
}: {
  task: Task | null;
  onClose: () => void;
  onSave: (updated: Task) => void;
}) {
  const [title, setTitle] = useState(task?.title ?? "");
  const [desc, setDesc] = useState(task?.description ?? "");
  const [priority, setPriority] = useState<Priority>(
    task?.priority ?? "medium",
  );
  const [assignee, setAssignee] = useState(task?.assignee ?? "");
  const [column, setColumn] = useState<ColumnId>(task?.column ?? "todo");
  const [tags, setTags] = useState<string[]>(task?.tags ?? []);
  const [subtasks, setSubtasks] = useState<SubTask[]>(task?.subtasks ?? []);

  const handleSave = () => {
    if (!task || !title.trim()) return;
    onSave({
      ...task,
      title,
      description: desc,
      priority,
      assignee: assignee || "Unassigned",
      column,
      tags,
      subtasks,
    });
    onClose();
  };

  return (
    <Modal
      open={!!task}
      onClose={onClose}
      title="Edit Task"
      size="lg"
      footer={
        <div className="flex justify-end w-full gap-2">
          <Button variant="ghost" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button size="sm" onClick={handleSave} disabled={!title.trim()}>
            Save Changes
          </Button>
        </div>
      }
    >
      <TaskFormFields
        title={title}
        setTitle={setTitle}
        desc={desc}
        setDesc={setDesc}
        priority={priority}
        setPriority={setPriority}
        column={column}
        setColumn={setColumn}
        assignee={assignee}
        setAssignee={setAssignee}
        tags={tags}
        setTags={setTags}
        subtasks={subtasks}
        setSubtasks={setSubtasks}
      />
    </Modal>
  );
}

// ─── Page ─────────────────────────────────────────────────────────
export default function KanbanPage() {
  const { toasts, toast, dismiss } = useToast();
  const nextId = useRef(INITIAL.length + 1);
  const headerRef = useRef<HTMLDivElement>(null);
  const filterRef = useRef<HTMLDivElement>(null);
  const [filterTop, setFilterTop] = useState(0);
  const [colHeaderTop, setColHeaderTop] = useState(0);
  useEffect(() => {
    const update = () => {
      const hh = headerRef.current?.offsetHeight ?? 0;
      const fh = filterRef.current?.offsetHeight ?? 0;
      setFilterTop(hh);
      setColHeaderTop(hh + fh);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  const [tasks, setTasks] = useState<Task[]>(INITIAL);
  const [addModal, setAddModal] = useState(false);
  const [newTaskCol, setNewTaskCol] = useState<ColumnId>("todo");
  const [editTask, setEditTask] = useState<Task | null>(null);
  const [filterPriority, setFilterPriority] = useState<Priority | "all">("all");
  const [search, setSearch] = useState("");
  const [sortDir, setSortDir] = useState<"none" | "desc" | "asc">("none");
  const [activeMobileCol, setActiveMobileCol] = useState<ColumnId>("todo");
  const [draggedId, setDraggedId] = useState<number | null>(null);
  const [dragOverCol, setDragOverCol] = useState<ColumnId | null>(null);
  const [dragOverTaskId, setDragOverTaskId] = useState<number | null>(null);
  const [dragAtEnd, setDragAtEnd] = useState<ColumnId | null>(null);

  const openAdd = (col: ColumnId) => {
    setNewTaskCol(col);
    setAddModal(true);
  };

  const moveTask = (id: number, col: ColumnId) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, column: col } : t)),
    );
    toast({
      title: `Moved to ${COLUMNS.find((c) => c.id === col)?.label}`,
      variant: "info",
    });
  };

  const addTask = (task: Omit<Task, "id">) => {
    setTasks((prev) => [...prev, { ...task, id: nextId.current++ }]);
    toast({ title: "Task added", variant: "success" });
  };

  const saveTask = (updated: Task) => {
    const moved =
      tasks.find((t) => t.id === updated.id)?.column !== updated.column;
    setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    toast({
      title: moved
        ? `Moved to ${COLUMNS.find((c) => c.id === updated.column)?.label}`
        : "Task updated",
      variant: "success",
    });
  };

  const deleteTask = (id: number) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    toast({ title: "Task deleted", variant: "info" });
  };

  const toggleSubtask = (taskId: number, subId: number) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id !== taskId
          ? t
          : {
              ...t,
              subtasks: t.subtasks.map((s) =>
                s.id === subId ? { ...s, done: !s.done } : s,
              ),
            },
      ),
    );
  };

  const handleDrop = (col: ColumnId) => {
    if (draggedId === null) return;
    const draggedTask = tasks.find((t) => t.id === draggedId);
    if (!draggedTask) return;

    if (dragAtEnd === col) {
      setTasks((prev) => {
        const without = prev.filter((t) => t.id !== draggedId);
        return [...without, { ...draggedTask, column: col }];
      });
      if (draggedTask.column !== col)
        toast({
          title: `Moved to ${COLUMNS.find((c) => c.id === col)?.label}`,
          variant: "info",
        });
    } else if (dragOverTaskId !== null && dragOverTaskId !== draggedId) {
      setTasks((prev) => {
        const without = prev.filter((t) => t.id !== draggedId);
        const targetIdx = without.findIndex((t) => t.id === dragOverTaskId);
        const inserted = [...without];
        inserted.splice(targetIdx, 0, { ...draggedTask, column: col });
        return inserted;
      });
      if (draggedTask.column !== col)
        toast({
          title: `Moved to ${COLUMNS.find((c) => c.id === col)?.label}`,
          variant: "info",
        });
    } else if (draggedTask.column !== col) {
      moveTask(draggedId, col);
    }

    setDraggedId(null);
    setDragOverCol(null);
    setDragOverTaskId(null);
    setDragAtEnd(null);
  };

  // Stats
  const doneCount = tasks.filter((t) => t.column === "done").length;
  const overallPct =
    tasks.length > 0 ? Math.round((doneCount / tasks.length) * 100) : 0;

  const filtered = useMemo(() => {
    const list = tasks.filter((t) => {
      const matchP = filterPriority === "all" || t.priority === filterPriority;
      const q = search.toLowerCase();
      return (
        matchP &&
        (!q ||
          t.title.toLowerCase().includes(q) ||
          t.assignee.toLowerCase().includes(q))
      );
    });
    if (sortDir === "none") return list;
    return [...list].sort((a, b) =>
      sortDir === "desc"
        ? PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority]
        : PRIORITY_RANK[b.priority] - PRIORITY_RANK[a.priority],
    );
  }, [tasks, filterPriority, search, sortDir]);

  return (
    <div className="flex flex-col min-h-screen overflow-x-clip bg-[radial-gradient(ellipse_at_top,#eff6ff_0%,#f8fafc_40%,#f1f5f9_100%)] dark:bg-[radial-gradient(ellipse_at_top,#111827_0%,#0a0a0a_40%,#0d0d10_100%)]">
      <Toaster toasts={toasts} onDismiss={dismiss} position="bottom-right" />
      <AddTaskModal
        key={`${newTaskCol}-${String(addModal)}`}
        open={addModal}
        onClose={() => setAddModal(false)}
        onAdd={addTask}
        defaultColumn={newTaskCol}
      />
      <EditTaskModal
        key={editTask?.id ?? "closed"}
        task={editTask}
        onClose={() => setEditTask(null)}
        onSave={saveTask}
      />

      {/* ── Header ── */}
      <div
        ref={headerRef}
        className="sticky top-0 z-20 px-6 pt-7 pb-5 md:px-8 border-b border-white/60 dark:border-neutral-900/30 bg-white/60 dark:bg-neutral-50/80 backdrop-blur-xl shadow-[0_1px_0_0_rgba(0,0,0,0.04)]"
      >
        <div className="flex items-start justify-between mb-5">
          <div>
            <div className="flex items-center gap-2.5 mb-1">
              <div className="w-1 h-6 rounded-full bg-gradient-to-b from-blue-500 to-violet-500" />
              <h1 className="text-xl font-bold tracking-tight text-neutral-900">
                Sprint Board
              </h1>
            </div>
            <p className="text-sm text-neutral-400 ml-3.5">
              Sprint 12 · May 19 – Jun 1
            </p>
          </div>
          <Button onClick={() => openAdd("todo")}>
            <Plus size={14} className="mr-1.5" /> Add Task
          </Button>
        </div>

        {/* Stats strip */}
        <div className="flex items-center gap-3">
          <span className="text-xs text-neutral-400 shrink-0">
            Overall Progress
          </span>
          <Progress value={overallPct} size="sm" className="flex-1 max-w-xs" />
          <span className="text-sm font-bold text-neutral-700 tabular-nums shrink-0">
            {overallPct}%
          </span>
          <span className="text-xs text-neutral-300">·</span>
          <span className="text-xs text-neutral-400 shrink-0">
            {doneCount} of {tasks.length} tasks done
          </span>
        </div>
      </div>

      {/* ── Filter bar ── */}
      <div
        ref={filterRef}
        className="sticky z-10 flex flex-wrap items-center gap-2 px-6 py-3 md:px-8 border-b border-white/60 dark:border-neutral-900/30 bg-white/50 dark:bg-neutral-50/80 backdrop-blur-xl shadow-[0_1px_0_0_rgba(0,0,0,0.03)]"
        style={{ top: filterTop }}
      >
        <div className="relative">
          <Search
            size={13}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none"
          />
          <input
            className="pl-8 pr-3 py-1.5 rounded-lg border border-neutral-200 bg-white text-sm text-neutral-700 placeholder:text-neutral-400 outline-none focus:border-neutral-400 transition-colors w-48"
            placeholder="Search tasks…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-0.5 bg-neutral-100 rounded-lg p-0.5">
          {(["all", "high", "medium", "low"] as const).map((p) => (
            <button
              key={p}
              onClick={() => setFilterPriority(p)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-all capitalize ${
                filterPriority === p
                  ? "bg-white text-neutral-900 shadow-sm"
                  : "text-neutral-500 hover:text-neutral-700"
              }`}
            >
              {p === "all" ? "All" : p}
            </button>
          ))}
        </div>
        {/* Sort by priority */}
        <button
          onClick={() =>
            setSortDir((d) =>
              d === "none" ? "desc" : d === "desc" ? "asc" : "none",
            )
          }
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all ${
            sortDir !== "none"
              ? "border-blue-200 bg-blue-50 text-blue-600"
              : "border-neutral-200 bg-white text-neutral-500 hover:text-neutral-700 hover:border-neutral-300"
          }`}
        >
          <ArrowDownUp size={12} />
          {sortDir === "desc"
            ? "High → Low"
            : sortDir === "asc"
              ? "Low → High"
              : "Sort"}
        </button>

        {(filterPriority !== "all" || search || sortDir !== "none") && (
          <button
            onClick={() => {
              setFilterPriority("all");
              setSearch("");
              setSortDir("none");
            }}
            className="flex items-center gap-1 text-xs transition-colors text-neutral-400 hover:text-neutral-700"
          >
            <X size={12} /> Clear
          </button>
        )}
        {(filterPriority !== "all" || search) && (
          <span className="text-xs text-neutral-400">
            {filtered.length} result{filtered.length !== 1 ? "s" : ""}
          </span>
        )}
      </div>

      {/* ── Board ── */}
      <div className="pb-6">
        {/* ── Mobile: tab bar (hidden md+) ── */}
        <div
          className="md:hidden sticky z-10 -mx-6 px-4 py-2.5 bg-white/60 dark:bg-neutral-50/80 backdrop-blur-xl border-b border-white/60 dark:border-neutral-900/30"
          style={{ top: filterTop }}
        >
          <div className="flex gap-1.5 overflow-x-auto scrollbar-none">
            {COLUMNS.map((col) => {
              const count = tasks.filter((t) => t.column === col.id).length;
              const active = activeMobileCol === col.id;
              return (
                <button
                  key={col.id}
                  onClick={() => setActiveMobileCol(col.id)}
                  className={`flex-none flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                    active
                      ? `${col.headerBg} ring-1 ring-black/8 text-neutral-800 shadow-sm`
                      : "text-neutral-500"
                  }`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${col.dot}`} />
                  {col.label}
                  <span
                    className={active ? "text-neutral-500" : "text-neutral-400"}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Mobile: single column cards ── */}
        <div className="px-6 pt-4 space-y-2 md:hidden">
          {(() => {
            const col = COLUMNS.find((c) => c.id === activeMobileCol)!;
            const colTasks = filtered.filter(
              (t) => t.column === activeMobileCol,
            );
            return colTasks.length === 0 ? (
              <button
                onClick={() => openAdd(activeMobileCol)}
                className="flex flex-col items-center w-full gap-2 py-10 border-2 border-dashed rounded-xl border-neutral-200"
              >
                <div className="flex items-center justify-center rounded-full w-9 h-9 bg-neutral-100">
                  <Plus size={16} className="text-neutral-400" />
                </div>
                <span className="text-xs text-neutral-400">
                  Add task to {col.label}
                </span>
              </button>
            ) : (
              colTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onMove={moveTask}
                  onEdit={setEditTask}
                  onDelete={deleteTask}
                  onToggleSubtask={toggleSubtask}
                  dragging={false}
                  onDragStart={() => {}}
                  onDragEnd={() => {}}
                />
              ))
            );
          })()}
        </div>

        {/* ── Desktop: sticky column header row (hidden mobile) ── */}
        <div
          className="hidden md:block sticky z-10 px-8 py-2 bg-white/40 backdrop-blur-xl border-y border-white/60 shadow-[0_4px_24px_-4px_rgba(0,0,0,0.06)]"
          style={{ top: colHeaderTop }}
        >
          <div
            className="grid"
            style={{
              gridTemplateColumns: `repeat(${COLUMNS.length}, minmax(0, 1fr))`,
              gap: "1rem",
            }}
          >
            {COLUMNS.map((col) => {
              const allColCount = tasks.filter(
                (t) => t.column === col.id,
              ).length;
              return (
                <div
                  key={col.id}
                  className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg ${col.headerBg} ring-1 ring-black/4 min-w-0`}
                >
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full ${col.dot} shadow-sm`}
                    />
                    <span className="text-xs font-semibold truncate text-neutral-800">
                      {col.label}
                    </span>
                    <span className="rounded-full bg-white/70 border border-neutral-200 px-1.5 py-0.5 text-[10px] font-semibold text-neutral-500 shadow-sm shrink-0">
                      {allColCount}
                    </span>
                  </div>
                  <button
                    onClick={() => openAdd(col.id)}
                    className="flex items-center justify-center w-5 h-5 ml-1 transition-all rounded-md shrink-0 text-neutral-400 hover:text-neutral-700 hover:bg-white/80"
                  >
                    <Plus size={12} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Desktop: cards grid (hidden mobile) ── */}
        <div
          className="hidden px-8 pt-4 md:grid"
          style={{
            gridTemplateColumns: `repeat(${COLUMNS.length}, minmax(0, 1fr))`,
            gap: "1rem",
          }}
        >
          {COLUMNS.map((col) => {
            const colTasks = filtered.filter((t) => t.column === col.id);
            const isOver = dragOverCol === col.id && draggedId !== null;
            return (
              <div
                key={col.id}
                className="flex flex-col min-w-0"
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOverCol(col.id);
                }}
                onDragLeave={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node))
                    setDragOverCol(null);
                }}
                onDrop={() => handleDrop(col.id)}
              >
                <div
                  className={`flex flex-col gap-2 rounded-xl transition-all duration-150 p-1 -m-1 ${
                    isOver && dragOverTaskId === null
                      ? `ring-2 ${col.ring} bg-white/60 dark:bg-neutral-900/60`
                      : ""
                  }`}
                >
                  {colTasks.map((task) => (
                    <div
                      key={task.id}
                      className="relative"
                      onDragOver={(e) => {
                        if (draggedId === null) return;
                        e.preventDefault();
                        e.stopPropagation();
                        setDragOverCol(col.id);
                        setDragOverTaskId(task.id);
                      }}
                      onDragLeave={(e) => {
                        if (draggedId === null) return;
                        if (!e.currentTarget.contains(e.relatedTarget as Node))
                          setDragOverTaskId(null);
                      }}
                    >
                      {dragOverTaskId === task.id && draggedId !== task.id && (
                        <div className="absolute -top-1 left-0 right-0 h-0.5 bg-blue-400 rounded-full z-20 shadow-sm" />
                      )}
                      <TaskCard
                        task={task}
                        onMove={moveTask}
                        onEdit={setEditTask}
                        onDelete={deleteTask}
                        onToggleSubtask={toggleSubtask}
                        dragging={draggedId === task.id}
                        onDragStart={() => setDraggedId(task.id)}
                        onDragEnd={() => {
                          setDraggedId(null);
                          setDragOverCol(null);
                          setDragOverTaskId(null);
                          setDragAtEnd(null);
                        }}
                      />
                    </div>
                  ))}
                  {colTasks.length > 0 && draggedId !== null && (
                    <div
                      className="relative h-4"
                      onDragOver={(e) => {
                        if (draggedId === null) return;
                        e.preventDefault();
                        e.stopPropagation();
                        setDragOverTaskId(null);
                        setDragAtEnd(col.id);
                      }}
                      onDragLeave={() => {
                        if (draggedId === null) return;
                        setDragAtEnd(null);
                      }}
                    >
                      {dragAtEnd === col.id && (
                        <div className="absolute top-1 left-0 right-0 h-0.5 bg-blue-400 rounded-full z-20 shadow-sm" />
                      )}
                    </div>
                  )}
                  {colTasks.length === 0 && (
                    <button
                      onClick={() => openAdd(col.id)}
                      className={`w-full rounded-xl border-2 border-dashed py-8 text-center transition-all group/empty ${
                        isOver
                          ? `border-current ${col.dot.replace("bg-", "text-")} bg-white/60`
                          : "border-neutral-200 hover:border-neutral-300 hover:bg-white/50"
                      }`}
                    >
                      {isOver ? (
                        <p className="text-xs font-semibold text-current">
                          Drop here
                        </p>
                      ) : (
                        <div className="flex flex-col items-center gap-1.5">
                          <div className="flex items-center justify-center w-8 h-8 transition-colors rounded-full bg-neutral-100 group-hover/empty:bg-neutral-200">
                            <Plus size={14} className="text-neutral-400" />
                          </div>
                          <span className="text-xs transition-colors text-neutral-400 group-hover/empty:text-neutral-500">
                            Add task
                          </span>
                        </div>
                      )}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
