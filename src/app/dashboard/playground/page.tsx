"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { Table } from "@/components/ui/Table";
import { Modal } from "@/components/ui/Modal";
import { Select } from "@/components/ui/Select";
import { Tabs } from "@/components/ui/Tabs";
import {
  Skeleton,
  SkeletonCard,
  SkeletonTable,
} from "@/components/ui/Skeleton";
import { Checkbox } from "@/components/ui/Checkbox";
import { RadioGroup } from "@/components/ui/Radio";
import { Toggle } from "@/components/ui/Toggle";
import { Alert } from "@/components/ui/Alert";
import { Spinner } from "@/components/ui/Spinner";
import { Toaster, useToast } from "@/components/ui/Toast";
import type { ToastPosition } from "@/components/ui/Toast";
import { Tooltip } from "@/components/ui/Tooltip";
import { DropdownMenu } from "@/components/ui/DropdownMenu";
import { Pagination } from "@/components/ui/Pagination";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { EmptyState } from "@/components/ui/EmptyState";
import { Textarea } from "@/components/ui/Textarea";
import { Progress } from "@/components/ui/Progress";
import {
  Search,
  Mail,
  Eye,
  EyeOff,
  Download,
  Plus,
  Trash2,
  Star,
  Copy,
  Check,
  Hash,
  MoreHorizontal,
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────
type SectionId =
  | "button"
  | "badge"
  | "avatar"
  | "input"
  | "select"
  | "checkbox"
  | "radio"
  | "toggle"
  | "card"
  | "table"
  | "tabs"
  | "modal"
  | "alert"
  | "skeleton"
  | "spinner"
  | "toaster"
  | "colors"
  | "breadcrumb"
  | "dropdown"
  | "empty"
  | "pagination"
  | "progress"
  | "textarea"
  | "tooltip";

const toc: { id: SectionId; label: string; count: string }[] = [
  { id: "alert",      label: "Alert",      count: "4 variants" },
  { id: "avatar",     label: "Avatar",     count: "3 sizes"    },
  { id: "badge",      label: "Badge",      count: "5 variants" },
  { id: "breadcrumb", label: "Breadcrumb", count: "2 demos"    },
  { id: "button",     label: "Button",     count: "5 variants" },
  { id: "card",       label: "Card",       count: "3 layouts"  },
  { id: "checkbox",   label: "Checkbox",   count: "3 states"   },
  { id: "colors",     label: "Colors",     count: "6 scales"   },
  { id: "dropdown",   label: "Dropdown",   count: "2 demos"    },
  { id: "empty",      label: "EmptyState", count: "2 demos"    },
  { id: "input",      label: "Input",      count: "4 demos"    },
  { id: "modal",      label: "Modal",      count: "3 sizes"    },
  { id: "pagination", label: "Pagination", count: "3 demos"    },
  { id: "progress",   label: "Progress",   count: "2 demos"    },
  { id: "radio",      label: "Radio",      count: "2 demos"    },
  { id: "select",     label: "Select",     count: "3 states"   },
  { id: "skeleton",   label: "Skeleton",   count: "3 patterns" },
  { id: "spinner",    label: "Spinner",    count: "4 sizes"    },
  { id: "table",      label: "Table",      count: "2 examples" },
  { id: "tabs",       label: "Tabs",       count: "2 variants" },
  { id: "textarea",   label: "Textarea",   count: "4 states"   },
  { id: "toaster",    label: "Toaster",    count: "5 variants" },
  { id: "toggle",     label: "Toggle",     count: "2 sizes"    },
  { id: "tooltip",    label: "Tooltip",    count: "2 demos"    },
];

// ─── Copy button ─────────────────────────────────────────────────
function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <button
      onClick={copy}
      className="inline-flex items-center gap-1.5 text-xs text-neutral-400 hover:text-neutral-700 transition-colors px-2 py-1 rounded hover:bg-neutral-100"
    >
      {copied ? (
        <Check size={12} className="text-emerald-500" />
      ) : (
        <Copy size={12} />
      )}
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}

// ─── Code block ──────────────────────────────────────────────────
function CodeBlock({ code }: { code: string }) {
  return (
    <div className="relative font-mono text-xs rounded-b-xl bg-neutral-950 text-neutral-200">
      <div className="sticky top-0 flex justify-end px-3 pt-2.5">
        <CopyButton text={code} />
      </div>
      <pre className="px-4 pb-4 overflow-x-auto leading-relaxed whitespace-pre">{code}</pre>
    </div>
  );
}

// ─── Props table ─────────────────────────────────────────────────
interface PropDef {
  name: string;
  type: string;
  default?: string;
  description: string;
}

function PropsTable({ props }: { props: PropDef[] }) {
  return (
    <div className="overflow-hidden border rounded-xl border-neutral-200">
      <div className="px-4 py-2.5 bg-neutral-50 border-b border-neutral-200">
        <span className="text-xs font-semibold tracking-widest uppercase text-neutral-500">
          Props
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-neutral-100">
              <th className="px-4 py-2.5 text-left text-xs font-medium text-neutral-400 w-32">
                Prop
              </th>
              <th className="px-4 py-2.5 text-left text-xs font-medium text-neutral-400 w-40">
                Type
              </th>
              <th className="px-4 py-2.5 text-left text-xs font-medium text-neutral-400 w-24">
                Default
              </th>
              <th className="px-4 py-2.5 text-left text-xs font-medium text-neutral-400">
                Description
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-50">
            {props.map((p) => (
              <tr
                key={p.name}
                className="transition-colors hover:bg-neutral-50"
              >
                <td className="px-4 py-2.5">
                  <code className="text-xs font-mono text-violet-700 bg-violet-50 px-1.5 py-0.5 rounded">
                    {p.name}
                  </code>
                </td>
                <td className="px-4 py-2.5">
                  <code className="text-xs font-mono text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">
                    {p.type}
                  </code>
                </td>
                <td className="px-4 py-2.5">
                  <code className="font-mono text-xs text-neutral-400">
                    {p.default ?? "—"}
                  </code>
                </td>
                <td className="px-4 py-2.5 text-xs text-neutral-500">
                  {p.description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Demo card (tab-style Preview / Code) ────────────────────────
function Demo({
  label,
  code,
  grid = false,
  children,
}: {
  label: string;
  code?: string;
  grid?: boolean;
  children: React.ReactNode;
}) {
  const [tab, setTab] = useState<"preview" | "code">("preview");
  return (
    <div className="overflow-hidden bg-white border rounded-xl border-neutral-200">
      {/* Header */}
      <div className="flex items-center justify-between px-4 border-b border-neutral-100 bg-neutral-50">
        <span className="text-xs font-medium text-neutral-500 py-2.5">
          {label}
        </span>
        {code && (
          <div className="flex -mb-px">
            {(["preview", "code"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-3 py-2.5 text-xs font-medium border-b-2 capitalize transition-colors ${
                  tab === t
                    ? "border-neutral-900 text-neutral-900"
                    : "border-transparent text-neutral-400 hover:text-neutral-700"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        )}
      </div>
      {/* Body */}
      {tab === "preview" ? (
        <div
          className={`p-6 ${grid ? "grid sm:grid-cols-2 gap-4" : "flex flex-wrap gap-3 items-center"} bg-[radial-gradient(#e5e5e5_1px,transparent_1px)] [background-size:16px_16px]`}
        >
          {children}
        </div>
      ) : (
        <CodeBlock code={code!} />
      )}
    </div>
  );
}

// ─── Knob helpers ────────────────────────────────────────────────
function KnobLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider mb-1.5">
      {children}
    </p>
  );
}

function KnobChips<T extends string>({
  options,
  value,
  onChange,
}: {
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((o) => (
        <button
          key={o}
          onClick={() => onChange(o)}
          className={`px-2.5 py-1 text-xs rounded-md border transition-colors ${
            value === o
              ? "border-neutral-900 bg-neutral-900 text-white"
              : "border-neutral-200 text-neutral-600 hover:border-neutral-400"
          }`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

function KnobToggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex items-center gap-2 cursor-pointer select-none">
      <div
        onClick={() => onChange(!checked)}
        className={`relative w-8 h-4 rounded-full transition-colors ${checked ? "bg-neutral-900" : "bg-neutral-200"}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-3 h-3 bg-white rounded-full shadow-sm transition-transform ${checked ? "translate-x-4" : ""}`}
        />
      </div>
      <span className="text-xs text-neutral-600">{label}</span>
    </label>
  );
}

// ─── Interactive Button knobs ─────────────────────────────────────
function ButtonPlayground() {
  const [variant, setVariant] = useState<
    "primary" | "secondary" | "outline" | "ghost" | "danger"
  >("primary");
  const [size, setSize] = useState<"sm" | "md" | "lg">("md");
  const [label, setLabel] = useState("Click me");
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);

  const code = `<Button variant="${variant}" size="${size}"${loading ? " loading" : ""}${disabled ? " disabled" : ""}>\n  ${label}\n</Button>`;

  return (
    <div className="overflow-hidden bg-white border rounded-xl border-neutral-200">
      <div className="px-4 py-2.5 border-b border-neutral-100 bg-neutral-50">
        <span className="text-xs font-medium text-neutral-500">
          Interactive
        </span>
      </div>
      <div className="grid divide-y sm:grid-cols-2 sm:divide-y-0 sm:divide-x divide-neutral-100">
        {/* Preview */}
        <div className="p-10 flex items-center justify-center bg-[radial-gradient(#e5e5e5_1px,transparent_1px)] [background-size:16px_16px]">
          <Button
            variant={variant}
            size={size}
            loading={loading}
            disabled={disabled}
          >
            {label}
          </Button>
        </div>
        {/* Controls */}
        <div className="p-4 space-y-4">
          <div>
            <KnobLabel>Variant</KnobLabel>
            <KnobChips
              options={
                ["primary", "secondary", "outline", "ghost", "danger"] as const
              }
              value={variant}
              onChange={setVariant}
            />
          </div>
          <div>
            <KnobLabel>Size</KnobLabel>
            <KnobChips
              options={["sm", "md", "lg"] as const}
              value={size}
              onChange={setSize}
            />
          </div>
          <div>
            <KnobLabel>Label</KnobLabel>
            <input
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              className="w-full border border-neutral-200 rounded-md px-2.5 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-neutral-900"
            />
          </div>
          <div className="flex gap-4 pt-1">
            <KnobToggle
              label="Loading"
              checked={loading}
              onChange={setLoading}
            />
            <KnobToggle
              label="Disabled"
              checked={disabled}
              onChange={setDisabled}
            />
          </div>
        </div>
      </div>
      {/* Generated code */}
      <div className="border-t border-neutral-100">
        <CodeBlock code={code} />
      </div>
    </div>
  );
}

// ─── Interactive Badge knobs ──────────────────────────────────────
function BadgePlayground() {
  const [variant, setVariant] = useState<
    "success" | "warning" | "danger" | "info" | "neutral"
  >("success");
  const [label, setLabel] = useState("Active");

  return (
    <div className="overflow-hidden bg-white border rounded-xl border-neutral-200">
      <div className="px-4 py-2.5 border-b border-neutral-100 bg-neutral-50">
        <span className="text-xs font-medium text-neutral-500">
          Interactive
        </span>
      </div>
      <div className="grid divide-y sm:grid-cols-2 sm:divide-y-0 sm:divide-x divide-neutral-100">
        <div className="p-10 flex items-center justify-center bg-[radial-gradient(#e5e5e5_1px,transparent_1px)] [background-size:16px_16px]">
          <Badge variant={variant}>{label}</Badge>
        </div>
        <div className="p-4 space-y-4">
          <div>
            <KnobLabel>Variant</KnobLabel>
            <KnobChips
              options={
                ["success", "warning", "danger", "info", "neutral"] as const
              }
              value={variant}
              onChange={setVariant}
            />
          </div>
          <div>
            <KnobLabel>Label</KnobLabel>
            <input
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              className="w-full border border-neutral-200 rounded-md px-2.5 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-neutral-900"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Interactive Avatar knobs ─────────────────────────────────────
function AvatarPlayground() {
  const [size, setSize] = useState<"sm" | "md" | "lg">("md");
  const [name, setName] = useState("Alice Johnson");

  return (
    <div className="overflow-hidden bg-white border rounded-xl border-neutral-200">
      <div className="px-4 py-2.5 border-b border-neutral-100 bg-neutral-50">
        <span className="text-xs font-medium text-neutral-500">
          Interactive
        </span>
      </div>
      <div className="grid divide-y sm:grid-cols-2 sm:divide-y-0 sm:divide-x divide-neutral-100">
        <div className="p-10 flex items-center justify-center bg-[radial-gradient(#e5e5e5_1px,transparent_1px)] [background-size:16px_16px]">
          <Avatar name={name} size={size} />
        </div>
        <div className="p-4 space-y-4">
          <div>
            <KnobLabel>Size</KnobLabel>
            <KnobChips
              options={["sm", "md", "lg"] as const}
              value={size}
              onChange={setSize}
            />
          </div>
          <div>
            <KnobLabel>Name</KnobLabel>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-neutral-200 rounded-md px-2.5 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-neutral-900"
            />
          </div>
          <p className="text-[11px] text-neutral-400">
            Color is auto-generated from the name string.
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Section ─────────────────────────────────────────────────────
function Section({
  id,
  title,
  description,
  importPath,
  props,
  children,
}: {
  id: SectionId;
  title: string;
  description: string;
  importPath?: string;
  props?: PropDef[];
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="space-y-4 scroll-mt-24">
      <div className="pb-3 border-b border-neutral-200">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <a
              href={`#${id}`}
              className="transition-colors text-neutral-300 hover:text-neutral-600"
            >
              <Hash size={16} />
            </a>
            <h2 className="text-lg font-semibold text-neutral-900">{title}</h2>
          </div>
          {importPath && (
            <div className="flex items-center gap-2">
              <code className="px-2 py-1 font-mono text-xs rounded bg-neutral-100 text-neutral-600">
                {importPath}
              </code>
              <CopyButton text={`import { ${title} } from "@/components/ui";`} />
            </div>
          )}
        </div>
        <p className="mt-1 ml-6 text-sm text-neutral-500">{description}</p>
      </div>
      {children}
      {props && <PropsTable props={props} />}
    </section>
  );
}

// ─── Color palette data ──────────────────────────────────────────
const colorPalette = [
  {
    name: "neutral", label: "Neutral", usage: "Text · Border · Background · UI chrome",
    swatches: [
      { shade: "50",  hex: "#fafafa" }, { shade: "100", hex: "#f5f5f5" },
      { shade: "200", hex: "#e5e5e5" }, { shade: "300", hex: "#d4d4d4" },
      { shade: "400", hex: "#a3a3a3" }, { shade: "500", hex: "#737373" },
      { shade: "600", hex: "#525252" }, { shade: "700", hex: "#404040" },
      { shade: "800", hex: "#262626" }, { shade: "900", hex: "#171717" },
      { shade: "950", hex: "#0a0a0a" },
    ],
  },
  {
    name: "emerald", label: "Emerald", usage: "Success · Positive status",
    swatches: [
      { shade: "50",  hex: "#ecfdf5" }, { shade: "100", hex: "#d1fae5" },
      { shade: "200", hex: "#a7f3d0" }, { shade: "300", hex: "#6ee7b7" },
      { shade: "400", hex: "#34d399" }, { shade: "500", hex: "#10b981" },
      { shade: "600", hex: "#059669" }, { shade: "700", hex: "#047857" },
      { shade: "800", hex: "#065f46" }, { shade: "900", hex: "#064e3b" },
    ],
  },
  {
    name: "amber", label: "Amber", usage: "Warning · Caution",
    swatches: [
      { shade: "50",  hex: "#fffbeb" }, { shade: "100", hex: "#fef3c7" },
      { shade: "200", hex: "#fde68a" }, { shade: "300", hex: "#fcd34d" },
      { shade: "400", hex: "#fbbf24" }, { shade: "500", hex: "#f59e0b" },
      { shade: "600", hex: "#d97706" }, { shade: "700", hex: "#b45309" },
      { shade: "800", hex: "#92400e" }, { shade: "900", hex: "#78350f" },
    ],
  },
  {
    name: "red", label: "Red", usage: "Danger · Error · Destructive action",
    swatches: [
      { shade: "50",  hex: "#fef2f2" }, { shade: "100", hex: "#fee2e2" },
      { shade: "200", hex: "#fecaca" }, { shade: "300", hex: "#fca5a5" },
      { shade: "400", hex: "#f87171" }, { shade: "500", hex: "#ef4444" },
      { shade: "600", hex: "#dc2626" }, { shade: "700", hex: "#b91c1c" },
      { shade: "800", hex: "#991b1b" }, { shade: "900", hex: "#7f1d1d" },
    ],
  },
  {
    name: "blue", label: "Blue", usage: "Info · Link · Focus ring",
    swatches: [
      { shade: "50",  hex: "#eff6ff" }, { shade: "100", hex: "#dbeafe" },
      { shade: "200", hex: "#bfdbfe" }, { shade: "300", hex: "#93c5fd" },
      { shade: "400", hex: "#60a5fa" }, { shade: "500", hex: "#3b82f6" },
      { shade: "600", hex: "#2563eb" }, { shade: "700", hex: "#1d4ed8" },
      { shade: "800", hex: "#1e40af" }, { shade: "900", hex: "#1e3a8a" },
    ],
  },
  {
    name: "violet", label: "Violet", usage: "Accent · Code highlight · Prop badge",
    swatches: [
      { shade: "50",  hex: "#f5f3ff" }, { shade: "100", hex: "#ede9fe" },
      { shade: "200", hex: "#ddd6fe" }, { shade: "300", hex: "#c4b5fd" },
      { shade: "400", hex: "#a78bfa" }, { shade: "500", hex: "#8b5cf6" },
      { shade: "600", hex: "#7c3aed" }, { shade: "700", hex: "#6d28d9" },
      { shade: "800", hex: "#5b21b6" }, { shade: "900", hex: "#4c1d95" },
    ],
  },
];

function SwatchCell({ shade, hex, onCopy }: { shade: string; hex: string; onCopy: (hex: string, shade: string) => void }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(hex);
    setCopied(true);
    onCopy(hex, shade);
    setTimeout(() => setCopied(false), 1500);
  };
  const isDark = parseInt(shade) >= 500;
  return (
    <div
      className="group relative flex-1 h-10 cursor-pointer"
      style={{ backgroundColor: hex }}
      onClick={copy}
      title={`${shade} — ${hex}`}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
        {copied
          ? <Check size={11} className={isDark ? "text-white" : "text-neutral-700"} />
          : <span className={`text-[9px] font-bold ${isDark ? "text-white/80" : "text-neutral-600"}`}>{shade}</span>
        }
      </div>
    </div>
  );
}

function ColorScale({ label, usage, swatches, onCopy }: {
  label: string;
  usage: string;
  swatches: { shade: string; hex: string }[];
  onCopy: (hex: string, shade: string) => void;
}) {
  return (
    <div className="flex items-center gap-4">
      <div className="w-28 shrink-0">
        <p className="text-xs font-semibold text-neutral-800">{label}</p>
        <p className="text-[10px] text-neutral-400 mt-0.5 leading-tight">{usage}</p>
      </div>
      <div className="flex flex-1 overflow-hidden rounded-lg">
        {swatches.map((s) => (
          <SwatchCell key={s.shade} shade={s.shade} hex={s.hex} onCopy={onCopy} />
        ))}
      </div>
    </div>
  );
}

// ─── Table data ──────────────────────────────────────────────────
interface SampleRow {
  name: string;
  role: string;
  status: "success" | "warning" | "danger" | "neutral";
}
const tableData: SampleRow[] = [
  { name: "Alice Johnson", role: "Admin", status: "success" },
  { name: "Bob Smith", role: "Editor", status: "warning" },
  { name: "Carol White", role: "Viewer", status: "neutral" },
  { name: "David Lee", role: "Editor", status: "danger" },
];
const tableColumns = [
  {
    header: "Name",
    accessor: (r: SampleRow) => (
      <div className="flex items-center gap-2.5">
        <Avatar name={r.name} size="sm" />
        <span className="text-sm font-medium text-neutral-900">{r.name}</span>
      </div>
    ),
  },
  { header: "Role", accessor: "role" as keyof SampleRow },
  {
    header: "Status",
    accessor: (r: SampleRow) => (
      <Badge variant={r.status}>
        {r.status.charAt(0).toUpperCase() + r.status.slice(1)}
      </Badge>
    ),
  },
];

// ─── Main ────────────────────────────────────────────────────────
export default function DashboardPlaygroundPage() {
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [inputVal, setInputVal] = useState("");
  const [emailErr, setEmailErr] = useState("");
  const [activeId, setActiveId] = useState<SectionId>("button");
  // Select
  const [selectVal, setSelectVal] = useState("");
  // Checkbox
  const [chk1, setChk1] = useState(false);
  const [chk2, setChk2] = useState(true);
  const [chk3, setChk3]       = useState(false);
  const [radioVal, setRadioVal]     = useState("email");
  const [tog1, setTog1]             = useState(true);
  const [tog2, setTog2]             = useState(false);
  const [tog3, setTog3]             = useState(true);
  // Modal
  const [modalSm, setModalSm] = useState(false);
  const [modalMd, setModalMd] = useState(false);
  const [modalLg, setModalLg] = useState(false);
  // Alert dismiss
  const [alerts, setAlerts] = useState({
    success: true,
    warning: true,
    danger: true,
    info: true,
  });
  // Pagination
  const [pageNum, setPageNum] = useState(1);
  // Toaster
  const { toasts, toast, dismiss } = useToast();
  const [toastPosition, setToastPosition] = useState<ToastPosition>("bottom-right");

  const handleLoad = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1800));
    setLoading(false);
  };

  useEffect(() => {
    const container = document.querySelector<HTMLElement>("main.overflow-y-auto, main[class*='overflow-y-auto']");

    const fromHash = () => {
      const hash = window.location.hash.slice(1);
      if (hash && toc.some((t) => t.id === hash)) {
        setActiveId(hash as SectionId);
        return true;
      }
      return false;
    };

    const fromScroll = () => {
      const offset = 120;
      const scrollTop = container ? container.scrollTop : window.scrollY;
      const clientHeight = container ? container.clientHeight : window.innerHeight;
      const scrollHeight = container ? container.scrollHeight : document.documentElement.scrollHeight;
      const remainingScroll = scrollHeight - clientHeight - scrollTop;
      let current = toc[0].id;
      for (const { id } of toc) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        // ปกติ: section ผ่าน offset แล้ว
        if (top <= offset) { current = id; continue; }
        // fallback: section อยู่ใน viewport แต่เลื่อนอีกไม่พอให้ถึง offset
        if (top < clientHeight && top - offset > remainingScroll) current = id;
      }
      setActiveId(current as SectionId);
    };

    const handleHash = () => { fromHash(); };

    fromScroll();
    const target: EventTarget = container ?? window;
    target.addEventListener("scroll", fromScroll, { passive: true });
    window.addEventListener("hashchange", handleHash);
    return () => {
      target.removeEventListener("scroll", fromScroll);
      window.removeEventListener("hashchange", handleHash);
    };
  }, []);
  return (
    <div className="flex max-w-6xl gap-8 px-8 pt-8 pb-4 mx-auto">
      {/* Main content */}
      <main className="flex-1 min-w-0 space-y-16">
        {/* Title */}
        <div className="space-y-1">
          <h1 className="text-xl font-semibold text-neutral-900">
            Component Playground
          </h1>
          <p className="text-sm text-neutral-500">
            Interactive reference for the design system. Use the{" "}
            <strong>Interactive</strong> panel to tweak props live, or click{" "}
            <strong>Code</strong> to see the implementation.
          </p>
        </div>

        {/* ── ALERT ───────────────────────────────── */}
        <Section
          id="alert"
          title="Alert"
          importPath="@/components/ui"
          description="Inline status banners in four semantic variants. Optional close button for dismissable alerts."
          props={[
            {
              name: "variant",
              type: '"success" | "warning" | "danger" | "info"',
              default: '"info"',
              description: "Semantic color and icon.",
            },
            {
              name: "title",
              type: "string",
              default: "—",
              description: "Bold headline text.",
            },
            {
              name: "description",
              type: "string",
              default: "—",
              description: "Secondary body text.",
            },
            {
              name: "onClose",
              type: "() => void",
              default: "—",
              description: "Renders an × button when provided.",
            },
          ]}
        >
          <Demo
            label="All variants"
            code={`<Alert variant="success" title="Saved!" description="Your changes have been published." />\n<Alert variant="warning" title="Heads up" description="Your trial ends in 3 days." />\n<Alert variant="danger"  title="Error"    description="Failed to save. Please try again." />\n<Alert variant="info"    title="New update" description="Version 2.1 is now available." />`}
          >
            <div className="w-full space-y-3">
              <Alert
                variant="success"
                title="Saved successfully"
                description="Your changes have been published to production."
              />
              <Alert
                variant="warning"
                title="Trial ending soon"
                description="Your free trial expires in 3 days. Upgrade to continue."
              />
              <Alert
                variant="danger"
                title="Failed to save"
                description="An error occurred. Please check your connection and try again."
              />
              <Alert
                variant="info"
                title="New version available"
                description="Version 2.1 is now available with performance improvements."
              />
            </div>
          </Demo>
          <Demo label="Dismissable">
            <div className="w-full space-y-3">
              {alerts.success && (
                <Alert
                  variant="success"
                  title="Deployment complete"
                  description="v3.2.0 is now live."
                  onClose={() => setAlerts((a) => ({ ...a, success: false }))}
                />
              )}
              {alerts.warning && (
                <Alert
                  variant="warning"
                  title="High memory usage"
                  description="Consider scaling up your instance."
                  onClose={() => setAlerts((a) => ({ ...a, warning: false }))}
                />
              )}
              {alerts.danger && (
                <Alert
                  variant="danger"
                  title="Service degraded"
                  description="API response times are above normal."
                  onClose={() => setAlerts((a) => ({ ...a, danger: false }))}
                />
              )}
              {alerts.info && (
                <Alert
                  variant="info"
                  title="Scheduled maintenance"
                  description="Downtime window: Sat 02:00–04:00 UTC."
                  onClose={() => setAlerts((a) => ({ ...a, info: false }))}
                />
              )}
              {!Object.values(alerts).some(Boolean) && (
                <div className="flex flex-col items-center gap-2 py-4">
                  <p className="text-sm text-neutral-400">
                    All alerts dismissed.
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setAlerts({
                        success: true,
                        warning: true,
                        danger: true,
                        info: true,
                      })
                    }
                  >
                    Reset
                  </Button>
                </div>
              )}
            </div>
          </Demo>
        </Section>

        {/* ── AVATAR ──────────────────────────────── */}
        <Section
          id="avatar"
          title="Avatar"
          importPath="@/components/ui"
          description="Profile image or color-coded initials. Color is deterministically derived from the name."
          props={[
            {
              name: "name",
              type: "string",
              default: '"User"',
              description: "Used to generate initials and pick a color.",
            },
            {
              name: "src",
              type: "string",
              default: "—",
              description: "Image URL. Falls back to initials if omitted.",
            },
            {
              name: "size",
              type: '"sm" | "md" | "lg"',
              default: '"md"',
              description: "Controls the avatar diameter.",
            },
            {
              name: "className",
              type: "string",
              default: "—",
              description: "Extra classes passed to the root element.",
            },
          ]}
        >
          <AvatarPlayground />
          <Demo
            label="Sizes"
            code={`<Avatar name="Alice Johnson" size="sm" />\n<Avatar name="Alice Johnson" size="md" />\n<Avatar name="Alice Johnson" size="lg" />`}
          >
            {(["sm", "md", "lg"] as const).map((s) => (
              <div key={s} className="flex flex-col items-center gap-1.5">
                <Avatar name="Alice Johnson" size={s} />
                <span className="text-xs text-neutral-400">{s}</span>
              </div>
            ))}
          </Demo>
          <Demo label="Auto color palette">
            {[
              "Alice Johnson",
              "Bob Smith",
              "Carol White",
              "David Lee",
              "Eva Green",
              "Frank Hill",
              "Grace Kim",
              "Henry Park",
            ].map((name) => (
              <div key={name} className="flex flex-col items-center gap-1.5">
                <Avatar name={name} size="md" />
                <span className="text-xs text-neutral-400">
                  {name.split(" ")[0]}
                </span>
              </div>
            ))}
          </Demo>
        </Section>

        {/* ── BADGE ───────────────────────────────── */}
        <Section
          id="badge"
          title="Badge"
          importPath="@/components/ui"
          description="Compact status indicators in five semantic variants with ring-inset border."
          props={[
            {
              name: "variant",
              type: '"success" | "warning" | "danger" | "info" | "neutral"',
              default: '"neutral"',
              description: "Semantic color variant.",
            },
            {
              name: "className",
              type: "string",
              default: "—",
              description: "Extra classes for override.",
            },
          ]}
        >
          <BadgePlayground />
          <Demo
            label="All variants"
            code={`<Badge variant="success">Success</Badge>\n<Badge variant="warning">Warning</Badge>\n<Badge variant="danger">Danger</Badge>\n<Badge variant="info">Info</Badge>\n<Badge variant="neutral">Neutral</Badge>`}
          >
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="danger">Danger</Badge>
            <Badge variant="info">Info</Badge>
            <Badge variant="neutral">Neutral</Badge>
          </Demo>
          <Demo label="Real-world labels">
            {(
              [
                "Active",
                "Pending",
                "Failed",
                "In Review",
                "Archived",
                "Paid",
                "Overdue",
                "v2.0",
              ] as const
            ).map((l, i) => (
              <Badge
                key={l}
                variant={
                  (
                    [
                      "success",
                      "warning",
                      "danger",
                      "info",
                      "neutral",
                      "success",
                      "danger",
                      "info",
                    ] as const
                  )[i]
                }
              >
                {l}
              </Badge>
            ))}
          </Demo>
        </Section>

        {/* ── BREADCRUMB ──────────────────────────── */}
        <Section
          id="breadcrumb"
          title="Breadcrumb"
          importPath="@/components/ui"
          description="Navigation path showing the user's location in the app hierarchy. Last item is non-clickable current page."
          props={[
            { name: "items",     type: "BreadcrumbItem[]", default: "—", description: "Array of { label, href? }. Last item renders as current page (no link)." },
            { name: "className", type: "string",           default: "—", description: "Extra classes for the nav element." },
          ]}
        >
          <Demo label="Basic" code={`<Breadcrumb items={[\n  { label: "Home",     href: "/" },\n  { label: "Settings", href: "/settings" },\n  { label: "Profile" },\n]} />`}>
            <Breadcrumb items={[
              { label: "Home", href: "#" },
              { label: "Settings", href: "#" },
              { label: "Profile" },
            ]} />
          </Demo>
          <Demo label="Deep path" code={`<Breadcrumb items={[\n  { label: "Dashboard", href: "/" },\n  { label: "Users",     href: "/users" },\n  { label: "Teams",     href: "/users/teams" },\n  { label: "Edit Team" },\n]} />`}>
            <Breadcrumb items={[
              { label: "Dashboard", href: "#" },
              { label: "Users", href: "#" },
              { label: "Teams", href: "#" },
              { label: "Edit Team" },
            ]} />
          </Demo>
        </Section>

        {/* ── BUTTON ──────────────────────────────── */}
        <Section
          id="button"
          title="Button"
          importPath="@/components/ui"
          description="Five variants, three sizes, and loading state. Extends native button attributes."
          props={[
            {
              name: "variant",
              type: '"primary" | "secondary" | "outline" | "ghost" | "danger"',
              default: '"primary"',
              description: "Visual style of the button.",
            },
            {
              name: "size",
              type: '"sm" | "md" | "lg"',
              default: '"md"',
              description: "Controls padding and font size.",
            },
            {
              name: "loading",
              type: "boolean",
              default: "false",
              description: "Shows a spinner and disables interaction.",
            },
            {
              name: "disabled",
              type: "boolean",
              default: "false",
              description: "Disables the button.",
            },
            {
              name: "className",
              type: "string",
              default: "—",
              description: "Extra Tailwind classes passed to the root element.",
            },
          ]}
        >
          <ButtonPlayground />
          <Demo
            label="Variants"
            code={`<Button variant="primary">Primary</Button>\n<Button variant="secondary">Secondary</Button>\n<Button variant="outline">Outline</Button>\n<Button variant="ghost">Ghost</Button>\n<Button variant="danger">Danger</Button>`}
          >
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
          </Demo>
          <Demo
            label="Sizes"
            code={`<Button size="sm">Small</Button>\n<Button size="md">Medium</Button>\n<Button size="lg">Large</Button>`}
          >
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </Demo>
          <Demo
            label="With icons & states"
            code={`<Button loading={loading} onClick={handleLoad}>Click me</Button>\n<Button disabled>Disabled</Button>\n<Button variant="outline" className="flex items-center gap-2">\n  <Download size={14} /> Download\n</Button>\n<Button variant="ghost" className="flex items-center gap-2 text-red-600 hover:bg-red-50">\n  <Trash2 size={14} /> Delete\n</Button>\n<Button variant="primary" className="flex items-center gap-2">\n  <Plus size={14} /> Create New\n</Button>`}
          >
            <Button loading={loading} onClick={handleLoad}>
              {loading ? "Loading…" : "Click me"}
            </Button>
            <Button disabled>Disabled</Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Download size={14} /> Download
            </Button>
            <Button
              variant="ghost"
              className="flex items-center gap-2 text-red-600 hover:bg-red-50"
            >
              <Trash2 size={14} /> Delete
            </Button>
            <Button variant="primary" className="flex items-center gap-2">
              <Plus size={14} /> Create New
            </Button>
          </Demo>
        </Section>

        {/* ── CARD ────────────────────────────────── */}
        <Section
          id="card"
          title="Card"
          importPath="@/components/ui"
          description="Composable card with CardHeader, CardContent, and CardFooter. All sub-components accept className."
          props={[
            {
              name: "className",
              type: "string",
              default: "—",
              description:
                "Passed to the root div. Use for width, margin, custom borders, etc.",
            },
          ]}
        >
          <div className="space-y-4">
            <Demo
              label="Header + Content"
              code={`<Card>\n  <CardHeader>\n    <h3>Title</h3>\n  </CardHeader>\n  <CardContent>\n    <p>Body content here.</p>\n  </CardContent>\n</Card>`}
            >
              <Card className="w-full">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-neutral-900">
                      Basic Card
                    </h3>
                    <Badge variant="success">Live</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-neutral-600">
                    Uses CardHeader + CardContent to structure layout cleanly.
                  </p>
                </CardContent>
              </Card>
            </Demo>
            <Demo
              label="With Footer"
              code={`<Card>\n  <CardHeader>…</CardHeader>\n  <CardContent>…</CardContent>\n  <CardFooter className="flex justify-between">\n    <span>Updated just now</span>\n    <Button size="sm">View</Button>\n  </CardFooter>\n</Card>`}
            >
              <Card className="w-full">
                <CardHeader>
                  <h3 className="text-sm font-semibold text-neutral-900">
                    With Footer
                  </h3>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-neutral-600">
                    CardFooter adds a tinted bottom section, great for actions.
                  </p>
                </CardContent>
                <CardFooter className="flex items-center justify-between">
                  <span className="text-xs text-neutral-400">
                    Updated just now
                  </span>
                  <Button size="sm" variant="outline">
                    View
                  </Button>
                </CardFooter>
              </Card>
            </Demo>
            <Demo label="Featured (col-span-2)">
              <Card className="w-full">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Star size={15} className="text-amber-400 fill-amber-400" />
                    <h3 className="text-sm font-semibold text-neutral-900">
                      Featured Card
                    </h3>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-neutral-600">
                    Cards are fully composable. The className prop passes
                    through to the root div for full customization control.
                  </p>
                </CardContent>
                <CardFooter className="flex justify-end gap-2">
                  <Button variant="ghost" size="sm">
                    Dismiss
                  </Button>
                  <Button size="sm">Learn more</Button>
                </CardFooter>
              </Card>
            </Demo>
          </div>
        </Section>

        {/* ── CHECKBOX ────────────────────────────── */}
        <Section
          id="checkbox"
          title="Checkbox"
          importPath="@/components/ui"
          description="Accessible checkbox with label, description, indeterminate state, and disabled support."
          props={[
            {
              name: "checked",
              type: "boolean",
              default: "false",
              description: "Controlled checked state.",
            },
            {
              name: "indeterminate",
              type: "boolean",
              default: "false",
              description: "Shows a dash — overrides checked visually.",
            },
            {
              name: "onChange",
              type: "(v: boolean) => void",
              default: "—",
              description: "Called on toggle.",
            },
            {
              name: "label",
              type: "string",
              default: "—",
              description: "Primary label text.",
            },
            {
              name: "description",
              type: "string",
              default: "—",
              description: "Secondary helper text below the label.",
            },
            {
              name: "disabled",
              type: "boolean",
              default: "false",
              description: "Disables interaction.",
            },
          ]}
        >
          <Demo
            label="States"
            code={`<Checkbox checked={checked} onChange={setChecked} label="Accept terms" />\n<Checkbox indeterminate label="Select all" />\n<Checkbox checked disabled label="Disabled" />`}
          >
            <div className="space-y-3">
              <Checkbox
                checked={chk1}
                onChange={setChk1}
                label="Subscribe to newsletter"
                description="Get weekly updates about new components."
              />
              <Checkbox
                checked={chk2}
                onChange={setChk2}
                label="Accept terms and conditions"
              />
              <Checkbox indeterminate label="Select all (indeterminate)" />
              <Checkbox checked disabled label="Disabled checked" />
              <Checkbox disabled label="Disabled unchecked" />
            </div>
          </Demo>
          <Demo label="Group example">
            <div className="space-y-2">
              <p className="mb-3 text-sm font-medium text-neutral-700">
                Notification preferences
              </p>
              {[
                {
                  label: "Email",
                  desc: "Receive updates via email",
                  state: chk1,
                  set: setChk1,
                },
                {
                  label: "Push",
                  desc: "Browser push notifications",
                  state: chk2,
                  set: setChk2,
                },
                {
                  label: "SMS",
                  desc: "Text message alerts",
                  state: chk3,
                  set: setChk3,
                },
              ].map(({ label, desc, state, set }) => (
                <Checkbox
                  key={label}
                  checked={state}
                  onChange={set}
                  label={label}
                  description={desc}
                />
              ))}
            </div>
          </Demo>
        </Section>

        {/* ── COLORS ──────────────────────────────── */}
        <Section
          id="colors"
          title="Colors"
          description="Recommended color scales from Tailwind CSS. Click any swatch to copy its hex value. Use these tokens consistently across components and templates."
        >
          <div className="space-y-3">
            {colorPalette.map((scale) => (
              <ColorScale
                key={scale.name}
                label={scale.label}
                usage={scale.usage}
                swatches={scale.swatches}
                onCopy={(hex, shade) =>
                  toast({ variant: "default", title: `Copied ${hex}`, description: `${scale.label} ${shade}` })
                }
              />
            ))}
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-neutral-400 mb-3">Semantic tokens</p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-3">
              {[
                { label: "Primary text",    bg: "#171717", note: "neutral-900" },
                { label: "Secondary text",  bg: "#737373", note: "neutral-500" },
                { label: "Subtle text",     bg: "#a3a3a3", note: "neutral-400" },
                { label: "Border",          bg: "#e5e5e5", note: "neutral-200" },
                { label: "Surface",         bg: "#f5f5f5", note: "neutral-100" },
                { label: "Page background", bg: "#fafafa", note: "neutral-50"  },
              ].map(({ label, bg, note }) => (
                <div key={label} className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg shrink-0 border border-neutral-200" style={{ backgroundColor: bg }} />
                  <div>
                    <p className="text-xs font-semibold text-neutral-800 leading-none">{label}</p>
                    <code className="text-[10px] text-neutral-400 mt-0.5 block font-mono">{note}</code>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* ── DROPDOWN ────────────────────────────── */}
        <Section
          id="dropdown"
          title="DropdownMenu"
          importPath="@/components/ui"
          description="Portal-based context menu. Supports icons, separators, danger variant, and disabled items."
          props={[
            { name: "trigger", type: "ReactElement",     default: "—",       description: "Element that opens the menu on click." },
            { name: "items",   type: "DropdownItem[]",   default: "—",       description: "Menu items: label, icon, onClick, variant, disabled, separator." },
            { name: "align",   type: '"left" | "right"', default: '"right"', description: "Which edge of the trigger the menu aligns to." },
          ]}
        >
          <Demo label="Basic actions" code={`<DropdownMenu\n  trigger={<Button variant="outline" size="sm">Actions</Button>}\n  items={[\n    { label: "Copy",     icon: Copy,     onClick: () => {} },\n    { label: "Download", icon: Download, onClick: () => {} },\n    { label: "Star",     icon: Star,     onClick: () => {} },\n    { label: "Delete",   icon: Trash2,   onClick: () => {}, variant: "danger", separator: true },\n  ]}\n/>`}>
            <DropdownMenu
              trigger={<Button variant="outline" size="sm">Actions</Button>}
              items={[
                { label: "Copy",     icon: Copy,     onClick: () => {} },
                { label: "Download", icon: Download, onClick: () => {} },
                { label: "Star",     icon: Star,     onClick: () => {} },
                { label: "Delete",   icon: Trash2,   onClick: () => {}, variant: "danger", separator: true },
              ]}
            />
          </Demo>
          <Demo label="Icon trigger + disabled" code={`<DropdownMenu\n  trigger={<button className="p-2 rounded-lg hover:bg-neutral-100"><MoreHorizontal size={16} /></button>}\n  items={[\n    { label: "View",     icon: Eye      },\n    { label: "Download", icon: Download },\n    { label: "Star",     icon: Star,    disabled: true, separator: true },\n    { label: "Delete",   icon: Trash2,  variant: "danger" },\n  ]}\n/>`}>
            <DropdownMenu
              trigger={
                <button className="p-2 rounded-lg hover:bg-neutral-100 text-neutral-500 transition-colors">
                  <MoreHorizontal size={16} />
                </button>
              }
              items={[
                { label: "View",     icon: Eye      },
                { label: "Download", icon: Download },
                { label: "Star",     icon: Star,    disabled: true, separator: true },
                { label: "Delete",   icon: Trash2,  variant: "danger" },
              ]}
            />
          </Demo>
        </Section>

        {/* ── EMPTY STATE ──────────────────────────── */}
        <Section
          id="empty"
          title="EmptyState"
          importPath="@/components/ui"
          description="Placeholder UI for empty lists, zero-result searches, or first-use screens."
          props={[
            { name: "title",       type: "string",           default: "—", description: "Primary message." },
            { name: "description", type: "string",           default: "—", description: "Supporting detail text." },
            { name: "icon",        type: "React.ElementType", default: "—", description: "Icon displayed above the title." },
            { name: "action",      type: "ReactNode",        default: "—", description: "Optional CTA button or link." },
          ]}
        >
          <Demo label="No results" code={`<EmptyState\n  icon={Search}\n  title="No results found"\n  description="Try adjusting your search or filters."\n/>`}>
            <EmptyState
              icon={Search}
              title="No results found"
              description="Try adjusting your search or filters to find what you're looking for."
            />
          </Demo>
          <Demo label="With action" code={`<EmptyState\n  icon={Plus}\n  title="No items yet"\n  description="Get started by creating your first item."\n  action={<Button size="sm">Create item</Button>}\n/>`}>
            <EmptyState
              icon={Plus}
              title="No items yet"
              description="Get started by creating your first item."
              action={<Button size="sm">Create item</Button>}
            />
          </Demo>
        </Section>

        {/* ── INPUT ───────────────────────────────── */}
        <Section
          id="input"
          title="Input"
          importPath="@/components/ui"
          description="Accessible text inputs with label, hint, icon slots, and error state."
          props={[
            {
              name: "label",
              type: "string",
              default: "—",
              description: "Rendered as a <label> above the input.",
            },
            {
              name: "hint",
              type: "string",
              default: "—",
              description: "Helper text shown below. Hidden when error is set.",
            },
            {
              name: "error",
              type: "string",
              default: "—",
              description: "Error message. Applies red styling to the field.",
            },
            {
              name: "leftIcon",
              type: "React.ReactNode",
              default: "—",
              description: "Node rendered inside the left padding.",
            },
            {
              name: "rightIcon",
              type: "React.ReactNode",
              default: "—",
              description: "Node rendered inside the right padding.",
            },
          ]}
        >
          <div className="space-y-4">
            <Demo
              label="Default + hint"
              code={`<Input label="Full name" placeholder="John Doe" />\n<Input label="Username" placeholder="@handle" hint="Must be unique." />`}
            >
              <div className="w-full space-y-3">
                <Input label="Full name" placeholder="John Doe" />
                <Input
                  label="Username"
                  placeholder="@handle"
                  hint="Must be unique across the platform."
                />
              </div>
            </Demo>
            <Demo
              label="With icons"
              code={`<Input label="Search" leftIcon={<Search size={14} />} placeholder="Search..." />\n<Input label="Email" type="email" leftIcon={<Mail size={14} />} placeholder="you@example.com" />`}
            >
              <div className="w-full space-y-3">
                <Input
                  label="Search"
                  placeholder="Search anything…"
                  leftIcon={<Search size={14} />}
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                />
                <Input
                  label="Email"
                  type="email"
                  placeholder="you@example.com"
                  leftIcon={<Mail size={14} />}
                />
              </div>
            </Demo>
            <Demo
              label="Password toggle"
              code={`<Input\n  label="Password"\n  type={show ? "text" : "password"}\n  rightIcon={\n    <button onClick={() => setShow(!show)}>\n      {show ? <EyeOff size={14} /> : <Eye size={14} />}\n    </button>\n  }\n/>`}
            >
              <div className="w-full">
                <Input
                  label="Password"
                  type={showPw ? "text" : "password"}
                  placeholder="••••••••"
                  rightIcon={
                    <button
                      onClick={() => setShowPw(!showPw)}
                      className="text-neutral-400 hover:text-neutral-700"
                    >
                      {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  }
                />
              </div>
            </Demo>
            <Demo
              label="Error state"
              code={`<Input label="Email" error="Please enter a valid email address." defaultValue="not-valid" />`}
            >
              <div className="w-full space-y-3">
                <Input
                  label="Email"
                  leftIcon={<Mail size={14} />}
                  defaultValue="not-an-email"
                  error="Please enter a valid email address."
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setEmailErr(emailErr ? "" : "This field is required.")
                  }
                >
                  Toggle error
                </Button>
                {emailErr && (
                  <Input
                    label="Required field"
                    placeholder="…"
                    error={emailErr}
                  />
                )}
              </div>
            </Demo>
          </div>
        </Section>

        {/* ── MODAL ───────────────────────────────── */}
        <Section
          id="modal"
          title="Modal"
          importPath="@/components/ui"
          description="Portal-based dialog with backdrop blur, Escape key dismiss, and scroll lock. Three sizes."
          props={[
            {
              name: "open",
              type: "boolean",
              default: "—",
              description: "Controls visibility.",
            },
            {
              name: "onClose",
              type: "() => void",
              default: "—",
              description: "Called on Escape or backdrop click.",
            },
            {
              name: "title",
              type: "string",
              default: "—",
              description: "Header title text.",
            },
            {
              name: "description",
              type: "string",
              default: "—",
              description: "Subtitle below the title.",
            },
            {
              name: "size",
              type: '"sm" | "md" | "lg"',
              default: '"md"',
              description: "Max-width of the panel.",
            },
            {
              name: "footer",
              type: "React.ReactNode",
              default: "—",
              description: "Renders in the tinted footer area.",
            },
          ]}
        >
          <Demo label="Sizes">
            <div className="flex flex-wrap gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setModalSm(true)}
              >
                Small
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setModalMd(true)}
              >
                Medium
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setModalLg(true)}
              >
                Large
              </Button>
            </div>
            <Modal
              open={modalSm}
              onClose={() => setModalSm(false)}
              size="sm"
              title="Delete item"
              description="This action cannot be undone."
              footer={
                <>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setModalSm(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => setModalSm(false)}
                  >
                    Delete
                  </Button>
                </>
              }
            >
              <p className="text-sm text-neutral-600">
                Are you sure you want to delete this item? All associated data
                will be permanently removed.
              </p>
            </Modal>
            <Modal
              open={modalMd}
              onClose={() => setModalMd(false)}
              size="md"
              title="Edit profile"
              description="Update your account details."
              footer={
                <>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setModalMd(false)}
                  >
                    Cancel
                  </Button>
                  <Button size="sm" onClick={() => setModalMd(false)}>
                    Save changes
                  </Button>
                </>
              }
            >
              <div className="space-y-3">
                <Select
                  label="Role"
                  options={[
                    { label: "Admin", value: "admin" },
                    { label: "Editor", value: "editor" },
                    { label: "Viewer", value: "viewer" },
                  ]}
                  value="admin"
                  onChange={() => {}}
                />
              </div>
            </Modal>
            <Modal
              open={modalLg}
              onClose={() => setModalLg(false)}
              size="lg"
              title="Import data"
              description="Upload a CSV file to bulk-import records."
              footer={
                <>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setModalLg(false)}
                  >
                    Cancel
                  </Button>
                  <Button size="sm" onClick={() => setModalLg(false)}>
                    Start import
                  </Button>
                </>
              }
            >
              <div className="flex flex-col items-center gap-2 p-10 text-center border-2 border-dashed border-neutral-200 rounded-xl">
                <Plus size={24} className="text-neutral-300" />
                <p className="text-sm font-medium text-neutral-600">
                  Drop your CSV file here
                </p>
                <p className="text-xs text-neutral-400">
                  or{" "}
                  <span className="underline cursor-pointer text-neutral-700">
                    browse files
                  </span>
                </p>
              </div>
            </Modal>
          </Demo>
        </Section>

        {/* ── PAGINATION ──────────────────────────── */}
        <Section
          id="pagination"
          title="Pagination"
          importPath="@/components/ui"
          description="Page navigation with ellipsis for large page counts. Fully controlled component."
          props={[
            { name: "page",         type: "number",         default: "—",  description: "Current page (1-based)." },
            { name: "totalPages",   type: "number",         default: "—",  description: "Total number of pages." },
            { name: "onChange",     type: "(page) => void", default: "—",  description: "Called when a page is selected." },
            { name: "siblingCount", type: "number",         default: "1",  description: "Pages shown each side of current." },
          ]}
        >
          <Demo label="Interactive" code={`<Pagination page={page} totalPages={10} onChange={setPage} />`}>
            <div className="flex flex-col items-center gap-3">
              <p className="text-sm text-neutral-500">Page {pageNum} of 10</p>
              <Pagination page={pageNum} totalPages={10} onChange={setPageNum} />
            </div>
          </Demo>
          <Demo label="Many pages" code={`<Pagination page={50} totalPages={100} onChange={() => {}} />`}>
            <Pagination page={50} totalPages={100} onChange={() => {}} />
          </Demo>
          <Demo label="Few pages" code={`<Pagination page={2} totalPages={3} onChange={() => {}} />`}>
            <Pagination page={2} totalPages={3} onChange={() => {}} />
          </Demo>
        </Section>

        {/* ── PROGRESS ─────────────────────────────── */}
        <Section
          id="progress"
          title="Progress"
          importPath="@/components/ui"
          description="Horizontal progress bar with 4 semantic variants and 3 sizes."
          props={[
            { name: "value",     type: "number",                                        default: "—",         description: "Current value (0 to max)." },
            { name: "max",       type: "number",                                        default: "100",       description: "Maximum value." },
            { name: "size",      type: '"sm" | "md" | "lg"',                           default: '"md"',      description: "Bar height." },
            { name: "variant",   type: '"default" | "success" | "warning" | "danger"', default: '"default"', description: "Color theme." },
            { name: "label",     type: "string",                                        default: "—",         description: "Text label above the bar." },
            { name: "showValue", type: "boolean",                                       default: "false",     description: "Shows percentage on the right." },
          ]}
        >
          <Demo label="Variants" code={`<Progress value={80} variant="default" label="Storage" showValue />\n<Progress value={65} variant="success" label="Uptime"  showValue />\n<Progress value={45} variant="warning" label="Memory"  showValue />\n<Progress value={20} variant="danger"  label="Disk"    showValue />`}>
            <div className="w-full space-y-3">
              <Progress value={80} variant="default" label="Storage" showValue />
              <Progress value={65} variant="success" label="Uptime"  showValue />
              <Progress value={45} variant="warning" label="Memory"  showValue />
              <Progress value={20} variant="danger"  label="Disk"    showValue />
            </div>
          </Demo>
          <Demo label="Sizes" code={`<Progress value={60} size="sm" />\n<Progress value={60} size="md" />\n<Progress value={60} size="lg" />`}>
            <div className="w-full space-y-3">
              <Progress value={60} size="sm" />
              <Progress value={60} size="md" />
              <Progress value={60} size="lg" />
            </div>
          </Demo>
        </Section>

        {/* ── RADIO ───────────────────────────────── */}
        <Section
          id="radio" title="RadioGroup" importPath="@/components/ui"
          description="Single-choice radio group in vertical or horizontal layout. Supports descriptions and disabled options."
          props={[
            { name: "options",     type: "RadioOption[]",           default: "—",          description: "Array of { label, value, description?, disabled? }." },
            { name: "value",       type: "string",                  default: "—",          description: "Controlled selected value." },
            { name: "onChange",    type: "(v: string) => void",     default: "—",          description: "Called when an option is selected." },
            { name: "name",        type: "string",                  default: "—",          description: "HTML name attribute for the radio group." },
            { name: "orientation", type: '"vertical" | "horizontal"', default: '"vertical"', description: "Direction of the option list." },
          ]}
        >
          <div className="space-y-4">
            <Demo label="Vertical (default)" code={`<RadioGroup\n  value={value}\n  onChange={setValue}\n  options={[\n    { label: "Email",     value: "email" },\n    { label: "Push",      value: "push"  },\n    { label: "SMS",       value: "sms"   },\n  ]}\n/>`}>
              <RadioGroup
                value={radioVal}
                onChange={setRadioVal}
                options={[
                  { label: "Email notifications", value: "email", description: "Receive updates via email" },
                  { label: "Push notifications",  value: "push",  description: "Browser push notifications" },
                  { label: "SMS alerts",          value: "sms",   description: "Text message alerts" },
                  { label: "None",                value: "none",  description: "No notifications" },
                ]}
              />
            </Demo>
            <Demo label="Horizontal + disabled" code={`<RadioGroup\n  orientation="horizontal"\n  value={value}\n  onChange={setValue}\n  options={options}\n/>`}>
              <div className="w-full space-y-5">
                <RadioGroup
                  orientation="horizontal"
                  value={radioVal}
                  onChange={setRadioVal}
                  options={[
                    { label: "Free",    value: "free"    },
                    { label: "Pro",     value: "pro"     },
                    { label: "Enterprise", value: "enterprise" },
                  ]}
                />
                <RadioGroup
                  value={radioVal}
                  onChange={setRadioVal}
                  options={[
                    { label: "Active",   value: "active"   },
                    { label: "Inactive", value: "inactive", disabled: true, description: "Not available in your region" },
                    { label: "Pending",  value: "pending"  },
                  ]}
                />
              </div>
            </Demo>
          </div>
        </Section>

        {/* ── SELECT ──────────────────────────────── */}
        <Section
          id="select"
          title="Select"
          importPath="@/components/ui"
          description="Custom dropdown with keyboard-dismissible overlay, checkmark on selected, and error/hint states."
          props={[
            {
              name: "options",
              type: "SelectOption[]",
              default: "—",
              description: "Array of { label, value } objects.",
            },
            {
              name: "value",
              type: "string",
              default: "—",
              description: "Controlled selected value.",
            },
            {
              name: "onChange",
              type: "(v: string) => void",
              default: "—",
              description: "Called when the user picks an option.",
            },
            {
              name: "placeholder",
              type: "string",
              default: '"Select…"',
              description: "Shown when no value is selected.",
            },
            {
              name: "label",
              type: "string",
              default: "—",
              description: "Label rendered above the trigger.",
            },
            {
              name: "hint",
              type: "string",
              default: "—",
              description: "Helper text shown below.",
            },
            {
              name: "error",
              type: "string",
              default: "—",
              description: "Error message. Applies red border.",
            },
            {
              name: "disabled",
              type: "boolean",
              default: "false",
              description: "Disables the select.",
            },
          ]}
        >
          <div className="space-y-4">
            <Demo
              label="Default"
              code={`<Select\n  label="Country"\n  placeholder="Select a country…"\n  options={options}\n  value={value}\n  onChange={setValue}\n/>`}
            >
              <div className="w-full">
                <Select
                  label="Country"
                  placeholder="Select a country…"
                  options={[
                    { label: "Thailand", value: "th" },
                    { label: "United States", value: "us" },
                    { label: "Japan", value: "jp" },
                    { label: "Germany", value: "de" },
                    { label: "Singapore", value: "sg" },
                  ]}
                  value={selectVal}
                  onChange={setSelectVal}
                  hint="This determines your timezone."
                />
              </div>
            </Demo>
            <Demo label="States">
              <div className="w-full space-y-3">
                <Select
                  label="Role"
                  options={[
                    { label: "Admin", value: "admin" },
                    { label: "Editor", value: "editor" },
                  ]}
                  value="admin"
                  onChange={() => {}}
                />
                <Select
                  label="Disabled"
                  options={[{ label: "Option A", value: "a" }]}
                  disabled
                  placeholder="Can't interact"
                  onChange={() => {}}
                />
                <Select
                  label="Error"
                  options={[{ label: "Option A", value: "a" }]}
                  error="Please select an option."
                  onChange={() => {}}
                />
              </div>
            </Demo>
          </div>
        </Section>

        {/* ── SKELETON ────────────────────────────── */}
        <Section
          id="skeleton"
          title="Skeleton"
          importPath="@/components/ui"
          description="Animated loading placeholders. Use the base Skeleton or pre-built SkeletonCard / SkeletonTable patterns."
          props={[
            {
              name: "className",
              type: "string",
              default: "—",
              description: "Width, height, and any extra classes.",
            },
            {
              name: "rounded",
              type: '"sm" | "md" | "lg" | "full"',
              default: '"md"',
              description: "Border radius of the placeholder.",
            },
          ]}
        >
          <Demo
            label="Base shapes"
            code={`<Skeleton className="w-48 h-4" />\n<Skeleton className="h-9 w-9" rounded="full" />\n<Skeleton className="w-full h-20" rounded="lg" />`}
          >
            <div className="w-full space-y-3">
              <Skeleton className="w-64 h-4" />
              <Skeleton className="w-48 h-4" />
              <Skeleton className="w-32 h-4" />
              <div className="flex items-center gap-3 pt-2">
                <Skeleton className="w-10 h-10" rounded="full" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-3.5 w-36" />
                  <Skeleton className="w-24 h-3" />
                </div>
              </div>
              <Skeleton className="w-full h-24" rounded="lg" />
            </div>
          </Demo>
          <Demo label="SkeletonCard">
            <SkeletonCard />
          </Demo>
          <Demo label="SkeletonTable">
            <SkeletonTable rows={3} />
          </Demo>
        </Section>

        {/* ── SPINNER ─────────────────────────────── */}
        <Section
          id="spinner"
          title="Spinner"
          importPath="@/components/ui"
          description="Lightweight CSS spinner for loading states. Supports 4 sizes and accepts className for custom colors."
          props={[
            { name: "size",      type: '"sm" | "md" | "lg" | "xl"', default: '"md"', description: "Controls width, height, and border width." },
            { name: "className", type: "string",                     default: "—",    description: "Override border colors or add margin/padding." },
          ]}
        >
          <Demo label="Sizes" code={`<Spinner size="sm" />\n<Spinner size="md" />\n<Spinner size="lg" />\n<Spinner size="xl" />`}>
            <Spinner size="sm" />
            <Spinner size="md" />
            <Spinner size="lg" />
            <Spinner size="xl" />
          </Demo>
          <Demo label="Custom colors" code={`<Spinner className="border-violet-200 border-t-violet-600" />\n<Spinner className="border-emerald-200 border-t-emerald-600" />\n<Spinner className="border-red-200 border-t-red-500" />\n<Spinner className="border-amber-200 border-t-amber-500" />`}>
            <Spinner className="border-violet-200 border-t-violet-600" />
            <Spinner className="border-emerald-200 border-t-emerald-600" />
            <Spinner className="border-red-200 border-t-red-500" />
            <Spinner className="border-amber-200 border-t-amber-500" />
          </Demo>
          <Demo label="Inline with text" code={`<div className="flex items-center gap-2">\n  <Spinner size="sm" />\n  <span>Loading…</span>\n</div>`}>
            <div className="flex items-center gap-2 text-sm text-neutral-600">
              <Spinner size="sm" />
              <span>Loading…</span>
            </div>
          </Demo>
        </Section>

        {/* ── TABLE ───────────────────────────────── */}
        <Section
          id="table"
          title="Table"
          importPath="@/components/ui"
          description="Generic typed table. Column accessors can be a key string or a render function returning any React node."
          props={[
            {
              name: "columns",
              type: "TableColumn<T>[]",
              default: "—",
              description: "Column definitions with header and accessor.",
            },
            {
              name: "data",
              type: "T[]",
              default: "—",
              description: "Array of row data objects.",
            },
            {
              name: "className",
              type: "string",
              default: '""',
              description: "Extra classes on the wrapper div.",
            },
          ]}
        >
          <Demo
            label="With data"
            code={`const columns = [\n  { header: "Name",   accessor: (r) => <Avatar name={r.name} /> },\n  { header: "Role",   accessor: "role" },\n  { header: "Status", accessor: (r) => <Badge>{r.status}</Badge> },\n];\n\n<Table columns={columns} data={data} />`}
          >
            <div className="w-full -mx-1">
              <Table columns={tableColumns} data={tableData} />
            </div>
          </Demo>
          <Demo label="Empty state">
            <div className="w-full -mx-1">
              <Table columns={tableColumns} data={[]} />
            </div>
          </Demo>
        </Section>

        {/* ── TABS ────────────────────────────────── */}
        <Section
          id="tabs"
          title="Tabs"
          importPath="@/components/ui"
          description="Tab navigation in underline and pill variants. Supports count badges and disabled tabs."
          props={[
            {
              name: "tabs",
              type: "TabItem[]",
              default: "—",
              description:
                "Array of { id, label, count?, disabled?, content? }.",
            },
            {
              name: "defaultTab",
              type: "string",
              default: "tabs[0].id",
              description: "Initially active tab id.",
            },
            {
              name: "variant",
              type: '"underline" | "pill"',
              default: '"underline"',
              description: "Visual style.",
            },
            {
              name: "onChange",
              type: "(id: string) => void",
              default: "—",
              description: "Called when active tab changes.",
            },
          ]}
        >
          <Demo
            label="Underline"
            code={`<Tabs variant="underline" tabs={[\n  { id: "overview", label: "Overview" },\n  { id: "activity", label: "Activity", count: 4 },\n  { id: "settings", label: "Settings" },\n]} />`}
          >
            <div className="w-full">
              <Tabs
                variant="underline"
                tabs={[
                  {
                    id: "overview",
                    label: "Overview",
                    content: (
                      <p className="text-sm text-neutral-500">
                        Overview content goes here.
                      </p>
                    ),
                  },
                  {
                    id: "activity",
                    label: "Activity",
                    count: 4,
                    content: (
                      <p className="text-sm text-neutral-500">
                        4 recent activity items.
                      </p>
                    ),
                  },
                  {
                    id: "settings",
                    label: "Settings",
                    content: (
                      <p className="text-sm text-neutral-500">
                        Settings panel content.
                      </p>
                    ),
                  },
                  { id: "billing", label: "Billing", disabled: true },
                ]}
              />
            </div>
          </Demo>
          <Demo label="Pill" code={`<Tabs variant="pill" tabs={tabs} />`}>
            <div className="w-full">
              <Tabs
                variant="pill"
                tabs={[
                  { id: "all", label: "All", count: 24 },
                  { id: "active", label: "Active", count: 8 },
                  { id: "archived", label: "Archived", count: 16 },
                ]}
              />
            </div>
          </Demo>
        </Section>

        {/* ── TOASTER ──────────────────────────────── */}
        <Section
          id="toaster"
          title="Toaster"
          importPath="@/components/ui"
          description="Portal-based toast notifications. Use the useToast hook to push toasts and place <Toaster> once in your layout."
          props={[
            { name: "toasts",    type: "ToastItem[]",   default: "—",              description: "List of active toasts from useToast()." },
            { name: "onDismiss", type: "(id) => void",  default: "—",              description: "Called when a toast closes (auto or manual)." },
            { name: "position",  type: "ToastPosition", default: '"bottom-right"', description: "Corner or edge where toasts appear." },
          ]}
        >
          <Toaster toasts={toasts} onDismiss={dismiss} position={toastPosition} />
          <Demo label="Trigger variants" code={`const { toasts, toast, dismiss } = useToast();\n\ntoast({ variant: "success", title: "Saved!", description: "Changes saved." });\ntoast({ variant: "warning", title: "Low storage", description: "Only 2 GB left." });\ntoast({ variant: "danger",  title: "Failed",   description: "Something went wrong." });\ntoast({ variant: "info",    title: "Update available" });\ntoast({ title: "Copied to clipboard" });`}>
            <div className="flex flex-wrap gap-2">
              {(["success","warning","danger","info","default"] as const).map((v) => (
                <Button
                  key={v}
                  variant={v === "danger" ? "danger" : v === "default" ? "secondary" : "outline"}
                  size="sm"
                  onClick={() => toast({
                    variant: v,
                    title: v === "success" ? "Saved!" : v === "warning" ? "Low storage" : v === "danger" ? "Request failed" : v === "info" ? "Update available" : "Copied to clipboard",
                    description: v === "success" ? "Your changes have been saved." : v === "warning" ? "Only 2 GB remaining." : v === "danger" ? "Something went wrong." : v === "info" ? "v2.1.0 is ready to install." : undefined,
                  })}
                >
                  {v.charAt(0).toUpperCase() + v.slice(1)}
                </Button>
              ))}
            </div>
          </Demo>
          <Demo label="Position">
            <div className="flex flex-wrap gap-2">
              {(["top-left","top-center","top-right","bottom-left","bottom-center","bottom-right"] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => { setToastPosition(p); toast({ title: `Position: ${p}` }); }}
                  className={`px-2.5 py-1 text-xs rounded-md border transition-colors ${toastPosition === p ? "border-neutral-900 bg-neutral-900 text-white" : "border-neutral-200 text-neutral-600 hover:border-neutral-400"}`}
                >
                  {p}
                </button>
              ))}
            </div>
          </Demo>
        </Section>

        {/* ── TEXTAREA ─────────────────────────────── */}
        <Section
          id="textarea"
          title="Textarea"
          importPath="@/components/ui"
          description="Multi-line text input with the same label/hint/error API as Input. Vertically resizable."
          props={[
            { name: "label",    type: "string",  default: "—",     description: "Label above the textarea." },
            { name: "hint",     type: "string",  default: "—",     description: "Helper text below." },
            { name: "error",    type: "string",  default: "—",     description: "Error message — turns border red." },
            { name: "disabled", type: "boolean", default: "false", description: "Disables the textarea." },
          ]}
        >
          <Demo label="States" code={`<Textarea label="Message"   placeholder="Write something…" />\n<Textarea label="With hint" hint="Max 500 characters." />\n<Textarea label="Error"     error="This field is required." />\n<Textarea label="Disabled"  disabled />`}>
            <div className="w-full space-y-4">
              <Textarea label="Message"   placeholder="Write something…" />
              <Textarea label="With hint" hint="Max 500 characters." placeholder="Describe your issue…" />
              <Textarea label="Error"     error="This field is required." defaultValue="bad input" />
              <Textarea label="Disabled"  disabled placeholder="Can't edit this field" />
            </div>
          </Demo>
        </Section>

        {/* ── TOGGLE ──────────────────────────────── */}
        <Section
          id="toggle" title="Toggle" importPath="@/components/ui"
          description="On/off switch in two sizes. Supports label, description, and disabled state."
          props={[
            { name: "checked",     type: "boolean",             default: "false",    description: "Controlled on/off state." },
            { name: "onChange",    type: "(v: boolean) => void",default: "—",        description: "Called when toggled." },
            { name: "label",       type: "string",              default: "—",        description: "Primary label text." },
            { name: "description", type: "string",              default: "—",        description: "Secondary helper text." },
            { name: "size",        type: '"sm" | "md"',         default: '"md"',     description: "Controls track and thumb size." },
            { name: "disabled",    type: "boolean",             default: "false",    description: "Disables interaction." },
          ]}
        >
          <Demo label="States" code={`<Toggle checked={on} onChange={setOn} label="Email notifications" />\n<Toggle checked={false} label="Disabled off" disabled />\n<Toggle checked={true}  label="Disabled on"  disabled />`}>
            <div className="space-y-3">
              <Toggle checked={tog1} onChange={setTog1} label="Email notifications"  description="Receive updates via email" />
              <Toggle checked={tog2} onChange={setTog2} label="Push notifications"   description="Browser push notifications" />
              <Toggle checked={tog3} onChange={setTog3} label="Marketing emails"     description="Promotions and announcements" />
              <Toggle checked={true}  label="Disabled on"  disabled />
              <Toggle checked={false} label="Disabled off" disabled />
            </div>
          </Demo>
          <Demo label="Sizes">
            <div className="space-y-3">
              <Toggle checked={tog1} onChange={setTog1} label="Medium (default)" size="md" />
              <Toggle checked={tog2} onChange={setTog2} label="Small" size="sm" />
            </div>
          </Demo>
        </Section>

        {/* ── TOOLTIP ─────────────────────────────── */}
        <Section
          id="tooltip"
          title="Tooltip"
          importPath="@/components/ui"
          description="Portal-based tooltip that appears after a short delay on hover or focus. Wraps any element."
          props={[
            { name: "content",  type: "ReactNode",                              default: "—",     description: "Tooltip text or node." },
            { name: "side",     type: '"top" | "bottom" | "left" | "right"',   default: '"top"', description: "Which side of the trigger to appear on." },
            { name: "delay",    type: "number",                                 default: "250",   description: "Milliseconds before tooltip appears." },
            { name: "children", type: "ReactElement",                           default: "—",     description: "Trigger element." },
          ]}
        >
          <Demo label="Sides" code={`<Tooltip content="Top"    side="top">    <Button>Top</Button>    </Tooltip>\n<Tooltip content="Bottom" side="bottom"> <Button>Bottom</Button> </Tooltip>\n<Tooltip content="Left"   side="left">   <Button>Left</Button>   </Tooltip>\n<Tooltip content="Right"  side="right">  <Button>Right</Button>  </Tooltip>`}>
            <Tooltip content="Appears on top"    side="top"><Button variant="outline" size="sm">Top</Button></Tooltip>
            <Tooltip content="Appears on bottom" side="bottom"><Button variant="outline" size="sm">Bottom</Button></Tooltip>
            <Tooltip content="Appears on left"   side="left"><Button variant="outline" size="sm">Left</Button></Tooltip>
            <Tooltip content="Appears on right"  side="right"><Button variant="outline" size="sm">Right</Button></Tooltip>
          </Demo>
          <Demo label="On icon buttons">
            <div className="flex items-center gap-2">
              <Tooltip content="Download report">
                <button className="p-2 rounded-lg hover:bg-neutral-100 text-neutral-500 transition-colors">
                  <Download size={16} />
                </button>
              </Tooltip>
              <Tooltip content="Add new item">
                <button className="p-2 rounded-lg hover:bg-neutral-100 text-neutral-500 transition-colors">
                  <Plus size={16} />
                </button>
              </Tooltip>
              <Tooltip content="Delete permanently" side="bottom">
                <button className="p-2 rounded-lg hover:bg-red-50 text-neutral-500 hover:text-red-500 transition-colors">
                  <Trash2 size={16} />
                </button>
              </Tooltip>
            </div>
          </Demo>
        </Section>

        {/* Footer */}
        <div className="pt-6 pb-2 text-center border-t border-neutral-200">
          <p className="text-xs text-neutral-400">
            DesignComponent UI · Next.js · Tailwind CSS v4 · lucide-react ·
            TypeScript
          </p>
        </div>
      </main>

      {/* Right TOC */}
      <aside className="w-48 shrink-0 self-start sticky top-8 max-h-[calc(100vh-8rem)] overflow-y-auto">
        <div className="space-y-1">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 mb-3 px-2">
            On this page
          </p>
          {toc.map(({ id, label, count }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById(id);
                const container = document.querySelector<HTMLElement>("main.overflow-y-auto, main[class*='overflow-y-auto']");
                if (el && container) {
                  const elTop = el.getBoundingClientRect().top;
                  const containerTop = container.getBoundingClientRect().top;
                  container.scrollBy({ top: elTop - containerTop - 96, behavior: "smooth" });
                } else if (el) {
                  el.scrollIntoView({ behavior: "smooth", block: "start" });
                }
                setActiveId(id as SectionId);
                window.history.replaceState(null, "", `#${id}`);
              }}
              className={`flex items-center justify-between px-2.5 py-1.5 rounded-md text-xs transition-colors ${
                activeId === id
                  ? "bg-neutral-900 text-white font-medium"
                  : "text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100"
              }`}
            >
              <span>{label}</span>
              <span
                className={`text-[10px] ${activeId === id ? "text-neutral-300" : "text-neutral-400"}`}
              >
                {count}
              </span>
            </a>
          ))}
        </div>
      </aside>
    </div>
  );
}
