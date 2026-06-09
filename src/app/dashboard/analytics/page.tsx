"use client";

import React, { useState, useSyncExternalStore } from "react";
import { Card, CardHeader, CardContent } from "@/components/ui";
import { Badge } from "@/components/ui";
import { Button } from "@/components/ui";
import { Table } from "@/components/ui";
import {
  TrendingUp,
  TrendingDown,
  Users,
  Eye,
  MousePointerClick,
  Clock,
  Globe,
  ArrowUpRight,
  Share2,
  Compass,
  Monitor,
  Smartphone,
  Tablet,
} from "lucide-react";

// ─── Dark-mode subscription (useSyncExternalStore) ───────────────
function subscribeDark(cb: () => void) {
  const obs = new MutationObserver(cb);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => obs.disconnect();
}
const getDark = () => document.documentElement.classList.contains("dark");
const getDarkServer = () => false;

// ─── Types ───────────────────────────────────────────────────────
type Range = "7d" | "30d" | "90d";

// ─── Chart data ──────────────────────────────────────────────────
const chartData: Record<
  Range,
  {
    values: number[];
    prev: number[];
    labels: readonly string[];
    total: string;
    change: string;
    trend: "up" | "down";
  }
> = {
  "7d": {
    values: [4200, 5100, 4600, 5800, 4300, 5500, 5200],
    prev: [3800, 4600, 4100, 5200, 3900, 4900, 4700],
    labels: ["May 14", "May 15", "May 16", "May 17", "May 18", "May 19", "May 20"],
    total: "34,700",
    change: "+8.3%",
    trend: "up",
  },
  "30d": {
    values: [
      3200, 4100, 3600, 4800, 3900, 5200, 4600, 5000, 4200, 5800, 4400, 6200, 5100,
      5700, 4600, 5300, 4100, 5600, 4700, 6100, 5200, 5900, 4500, 5400, 4000, 5700,
      4600, 5200, 4100, 5500,
    ],
    prev: [
      2800, 3700, 3200, 4300, 3500, 4800, 4100, 4600, 3800, 5300, 4000, 5700, 4600,
      5200, 4200, 4900, 3700, 5100, 4300, 5600, 4700, 5400, 4100, 4900, 3600, 5200,
      4200, 4800, 3700, 5100,
    ],
    labels: ["May 1", "May 8", "May 15", "May 22", "May 30"],
    total: "128,450",
    change: "+12.4%",
    trend: "up",
  },
  "90d": {
    values: [
      2800, 3100, 2600, 3500, 3200, 4100, 3700, 4600, 3400, 4200, 3900, 4800, 4300,
      5000, 4500, 5400, 4900, 5700, 5100, 5900, 4600, 5300, 4800, 5600, 5100, 6000,
      5400, 6200, 5700, 6400,
    ],
    prev: [
      2200, 2600, 2100, 3000, 2700, 3500, 3100, 4000, 2900, 3700, 3400, 4200, 3800,
      4400, 4000, 4800, 4300, 5100, 4500, 5300, 4100, 4700, 4300, 5000, 4600, 5400,
      4900, 5600, 5200, 5800,
    ],
    labels: ["Mar 1", "Apr 1", "Apr 20", "May 1", "May 20"],
    total: "412,300",
    change: "+24.1%",
    trend: "up",
  },
};

// ─── Sparkline ───────────────────────────────────────────────────
function Sparkline({ values, color = "#10b981" }: { values: number[]; color?: string }) {
  const W = 64,
    H = 24;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const px = (i: number) => (i / (values.length - 1)) * W;
  const py = (v: number) => H - ((v - min) / range) * H * 0.8 - H * 0.1;
  const path = values
    .map((v, i) => `${i === 0 ? "M" : "L"}${px(i).toFixed(1)},${py(v).toFixed(1)}`)
    .join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} className="shrink-0">
      <path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// ─── Dual-Line Traffic Chart ──────────────────────────────────────
function TrafficChart({
  data,
  prev,
  xLabels,
  primaryColor = "#171717",
  bgColor = "#ffffff",
  isDark = false,
}: {
  data: readonly number[];
  prev: readonly number[];
  xLabels: readonly string[];
  primaryColor?: string;
  bgColor?: string;
  isDark?: boolean;
}) {
  const [hovered, setHovered] = useState<number | null>(null);

  const gridColor    = isDark ? "#262626" : "#f5f5f5";
  const axisColor    = isDark ? "#525252" : "#b5b5b5";
  const prevLine     = isDark ? "#525252" : "#d4d4d4";

  const W = 560,
    H = 180;
  const pad = { t: 14, r: 12, b: 28, l: 48 };
  const iW = W - pad.l - pad.r;
  const iH = H - pad.t - pad.b;

  const rawMax = Math.max(...data, ...prev);
  const maxV = Math.ceil((rawMax * 1.15) / 1000) * 1000;
  const yStep = maxV / 4;

  const px = (i: number) =>
    data.length === 1 ? pad.l + iW / 2 : pad.l + (i / (data.length - 1)) * iW;
  const py = (v: number) => pad.t + iH - (v / maxV) * iH;

  const makeLinePath = (vals: readonly number[]) =>
    vals
      .map((v, i) => `${i === 0 ? "M" : "L"}${px(i).toFixed(1)},${py(v).toFixed(1)}`)
      .join(" ");

  const currentLine = makeLinePath(data);
  const currentArea =
    currentLine +
    ` L${px(data.length - 1).toFixed(1)},${(pad.t + iH).toFixed(1)}` +
    ` L${pad.l.toFixed(1)},${(pad.t + iH).toFixed(1)} Z`;
  const prevLinePath = makeLinePath(prev);

  const xLabelIndices = xLabels.map((_, i) =>
    Math.round((i / (xLabels.length - 1)) * (data.length - 1)),
  );

  return (
    <div className="relative w-full select-none">
      {/* Legend */}
      <div className="flex items-center gap-4 mb-2 px-1">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-0.5 bg-neutral-900 rounded-full inline-block" />
          <span className="text-xs text-neutral-500">This period</span>
        </div>
        <div className="flex items-center gap-1.5">
          <svg width="12" height="4" viewBox="0 0 12 4">
            <line
              x1="0"
              y1="2"
              x2="12"
              y2="2"
              stroke={prevLine}
              strokeWidth="2"
              strokeDasharray="3 2"
            />
          </svg>
          <span className="text-xs text-neutral-400">Last period</span>
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} width="100%" onMouseLeave={() => setHovered(null)}>
        <defs>
          <linearGradient id="areaFillCurrent" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={primaryColor} stopOpacity="0.08" />
            <stop offset="100%" stopColor={primaryColor} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Grid */}
        {Array.from({ length: 5 }).map((_, i) => {
          const v = yStep * i;
          const yPos = py(v);
          return (
            <g key={i}>
              <line
                x1={pad.l}
                y1={yPos}
                x2={W - pad.r}
                y2={yPos}
                stroke={gridColor}
                strokeWidth="1"
              />
              <text x={pad.l - 6} y={yPos + 4} textAnchor="end" fontSize="7" fill={axisColor}>
                {v === 0 ? "0" : `${(v / 1000).toFixed(0)}k`}
              </text>
            </g>
          );
        })}

        {/* Previous period */}
        <path
          d={prevLinePath}
          fill="none"
          stroke={prevLine}
          strokeWidth="1.5"
          strokeDasharray="4 3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Current period */}
        <path d={currentArea} fill="url(#areaFillCurrent)" />
        <path
          d={currentLine}
          fill="none"
          stroke={primaryColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Hover zones */}
        {data.map((_, i) => (
          <rect
            key={i}
            x={px(i) - iW / data.length / 2}
            y={pad.t}
            width={iW / data.length}
            height={iH}
            fill="transparent"
            onMouseEnter={() => setHovered(i)}
          />
        ))}

        {/* Dots — current */}
        {data.map((v, i) => {
          const isHov = hovered === i;
          if (!isHov && data.length > 20) return null;
          return (
            <circle
              key={i}
              cx={px(i)}
              cy={py(v)}
              r={isHov ? 4.5 : 2.5}
              fill={isHov ? primaryColor : bgColor}
              stroke={primaryColor}
              strokeWidth="1.75"
            />
          );
        })}

        {/* Dot — previous (hovered) */}
        {hovered !== null && (
          <circle
            cx={px(hovered)}
            cy={py(prev[hovered])}
            r={3.5}
            fill={bgColor}
            stroke={prevLine}
            strokeWidth="1.5"
          />
        )}

        {/* Crosshair */}
        {hovered !== null && (
          <line
            x1={px(hovered)}
            y1={pad.t}
            x2={px(hovered)}
            y2={pad.t + iH}
            stroke={primaryColor}
            strokeWidth="1"
            strokeDasharray="3 3"
            opacity="0.2"
          />
        )}

        {/* X labels */}
        {xLabelIndices.map((idx, i) => (
          <text
            key={i}
            x={px(idx)}
            y={H - 4}
            textAnchor={i === 0 ? "start" : i === xLabels.length - 1 ? "end" : "middle"}
            fontSize="7"
            fill={axisColor}
          >
            {xLabels[i]}
          </text>
        ))}
      </svg>

      {/* Tooltip */}
      {hovered !== null &&
        (() => {
          const leftPct =
            ((pad.l + (hovered / (data.length - 1)) * iW) / W) * 100;
          const topPct = (py(data[hovered]) / H) * 100;
          return (
            <div
              className="absolute pointer-events-none z-10 bg-neutral-900 text-white text-xs rounded-lg px-3 py-2 shadow-xl whitespace-nowrap -translate-x-1/2 -translate-y-full -mt-2"
              style={{ left: `${leftPct}%`, top: `${topPct}%` }}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-white inline-block" />
                <span className="font-semibold">{data[hovered].toLocaleString()}</span>
                <span className="text-neutral-400">this period</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-neutral-500 inline-block" />
                <span className="font-semibold text-neutral-300">
                  {prev[hovered].toLocaleString()}
                </span>
                <span className="text-neutral-500">last period</span>
              </div>
            </div>
          );
        })()}
    </div>
  );
}

// ─── Donut Chart ─────────────────────────────────────────────────
function DonutChart({
  segments,
  size = 120,
  active,
  onHover,
  onSelect,
}: {
  segments: { value: number; color: string; label: string }[];
  size?: number;
  active?: string | null;
  onHover?: (label: string | null) => void;
  onSelect?: (label: string | null) => void;
}) {
  const cx = size / 2,
    cy = size / 2;
  const outerR = size * 0.44;
  const innerR = size * 0.28;
  const gap = 2;
  const popOut = size * 0.07;
  const total = segments.reduce((s, seg) => s + seg.value, 0);
  const toRad = (deg: number) => (deg * Math.PI) / 180;

  const anglePerSeg = segments.map(
    (seg) => (seg.value / total) * (360 - segments.length * gap),
  );
  const startAngles = anglePerSeg.map((_, i) =>
    anglePerSeg.slice(0, i).reduce((s, a) => s + a + gap, -90),
  );

  const arcs = segments.map((seg, i) => {
    const start = startAngles[i];
    const end = start + anglePerSeg[i];
    const midAngle = toRad(start + anglePerSeg[i] / 2);

    const startR = toRad(start);
    const endR = toRad(end);
    const large = anglePerSeg[i] > 180 ? 1 : 0;

    const ox1 = cx + outerR * Math.cos(startR);
    const oy1 = cy + outerR * Math.sin(startR);
    const ox2 = cx + outerR * Math.cos(endR);
    const oy2 = cy + outerR * Math.sin(endR);
    const ix1 = cx + innerR * Math.cos(endR);
    const iy1 = cy + innerR * Math.sin(endR);
    const ix2 = cx + innerR * Math.cos(startR);
    const iy2 = cy + innerR * Math.sin(startR);

    const path = [
      `M ${ox1.toFixed(2)} ${oy1.toFixed(2)}`,
      `A ${outerR} ${outerR} 0 ${large} 1 ${ox2.toFixed(2)} ${oy2.toFixed(2)}`,
      `L ${ix1.toFixed(2)} ${iy1.toFixed(2)}`,
      `A ${innerR} ${innerR} 0 ${large} 0 ${ix2.toFixed(2)} ${iy2.toFixed(2)}`,
      `Z`,
    ].join(" ");

    const dx = Math.cos(midAngle) * popOut;
    const dy = Math.sin(midAngle) * popOut;

    return { ...seg, path, dx, dy };
  });

  const hasActive = active != null;

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      width={size}
      height={size}
      style={{ overflow: "visible" }}
    >
      {/* Visual layer — translates on active, no pointer events */}
      {arcs.map((arc) => {
        const isActive = arc.label === active;
        const dimmed = hasActive && !isActive;
        return (
          <path
            key={`v-${arc.label}`}
            d={arc.path}
            fill={arc.color}
            transform={isActive ? `translate(${arc.dx.toFixed(2)}, ${arc.dy.toFixed(2)})` : ""}
            opacity={dimmed ? 0.2 : 1}
            style={{ transition: "opacity 0.2s, transform 0.2s", pointerEvents: "none" }}
          />
        );
      })}
      {/* Hit area layer — stays in place, handles all events */}
      {arcs.map((arc) => (
        <path
          key={`h-${arc.label}`}
          d={arc.path}
          fill="transparent"
          style={{ cursor: "pointer" }}
          onMouseEnter={() => onHover?.(arc.label)}
          onMouseLeave={() => onHover?.(null)}
          onClick={() => onSelect?.(arc.label === active ? null : arc.label)}
        />
      ))}
    </svg>
  );
}

// ─── Static data ─────────────────────────────────────────────────
const metrics = [
  {
    label: "Page Views",
    value: "128,450",
    change: "+12.4%",
    trend: "up" as const,
    icon: Eye,
    sparkValues: [3200, 4100, 3600, 4800, 3900, 5200, 4600],
    sparkColor: "#10b981",
  },
  {
    label: "Unique Visitors",
    value: "43,210",
    change: "+8.1%",
    trend: "up" as const,
    icon: Users,
    sparkValues: [5200, 5900, 5400, 6100, 5800, 6400, 6200],
    sparkColor: "#3b82f6",
  },
  {
    label: "Click Rate",
    value: "3.62%",
    change: "-0.8%",
    trend: "down" as const,
    icon: MousePointerClick,
    sparkValues: [4.2, 4.0, 3.9, 3.8, 3.7, 3.6, 3.62],
    sparkColor: "#ef4444",
  },
  {
    label: "Avg. Session",
    value: "4m 32s",
    change: "+1.2%",
    trend: "up" as const,
    icon: Clock,
    sparkValues: [240, 250, 255, 260, 265, 270, 272],
    sparkColor: "#8b5cf6",
  },
];


const countries = [
  { name: "United States", flag: "🇺🇸", visits: "42,310", pct: 32.9 },
  { name: "Thailand", flag: "🇹🇭", visits: "21,880", pct: 17.0 },
  { name: "United Kingdom", flag: "🇬🇧", visits: "15,420", pct: 12.0 },
  { name: "Germany", flag: "🇩🇪", visits: "11,240", pct: 8.7 },
  { name: "Japan", flag: "🇯🇵", visits: "8,960", pct: 7.0 },
  { name: "France", flag: "🇫🇷", visits: "7,350", pct: 5.7 },
];

interface TopPage {
  page: string;
  views: string;
  bounce: string;
  avgTime: string;
  status: "success" | "warning" | "info";
}

const topPages: TopPage[] = [
  { page: "/dashboard", views: "32,410", bounce: "24%", avgTime: "5m 12s", status: "success" },
  { page: "/login", views: "21,880", bounce: "61%", avgTime: "1m 48s", status: "warning" },
  { page: "/dashboard/users", views: "14,220", bounce: "18%", avgTime: "6m 30s", status: "success" },
  { page: "/dashboard/analytics", views: "9,540", bounce: "31%", avgTime: "4m 15s", status: "info" },
  { page: "/dashboard/reports", views: "5,110", bounce: "44%", avgTime: "2m 55s", status: "warning" },
];

const topPageColumns = [
  {
    header: "Page",
    accessor: (row: TopPage) => (
      <span className="font-mono text-xs text-neutral-600">{row.page}</span>
    ),
  },
  {
    header: "Views",
    accessor: (row: TopPage) => (
      <span className="text-sm font-semibold text-neutral-900">{row.views}</span>
    ),
  },
  {
    header: "Bounce",
    accessor: (row: TopPage) => (
      <span className={`text-sm ${parseInt(row.bounce) > 40 ? "text-amber-600" : "text-neutral-600"}`}>
        {row.bounce}
      </span>
    ),
  },
  {
    header: "Avg. Time",
    accessor: (row: TopPage) => (
      <span className="text-xs text-neutral-500">{row.avgTime}</span>
    ),
  },
  {
    header: "Health",
    accessor: (row: TopPage) => (
      <Badge variant={row.status}>
        {row.status === "success" ? "Good" : row.status === "warning" ? "High" : "Normal"}
      </Badge>
    ),
  },
];

const ranges: Range[] = ["7d", "30d", "90d"];

// ─── Page ────────────────────────────────────────────────────────
export default function AnalyticsPage() {
  const [range, setRange] = useState<Range>("30d");
  const current = chartData[range];

  const isDark = useSyncExternalStore(subscribeDark, getDark, getDarkServer);
  const primaryColor = isDark ? "#fafafa" : "#171717";
  const bgColor = isDark ? "#0a0a0a" : "#ffffff";

  const trafficSources = [
    { label: "Organic Search", value: 45, visits: "57,802", icon: Globe, color: primaryColor },
    { label: "Direct", value: 28, visits: "35,966", icon: Compass, color: "#10b981" },
    { label: "Referral", value: 15, visits: "19,267", icon: ArrowUpRight, color: "#f59e0b" },
    { label: "Social", value: 12, visits: "15,415", icon: Share2, color: "#3b82f6" },
  ];

  const devices = [
    { label: "Desktop", value: 58, icon: Monitor, color: primaryColor, visitors: "25,062" },
    { label: "Mobile", value: 34, icon: Smartphone, color: "#10b981", visitors: "14,691" },
    { label: "Tablet", value: 8, icon: Tablet, color: "#f59e0b", visitors: "3,457" },
  ];

  const funnelSteps = [
    { label: "Page Views", count: 128450, pct: 100, color: primaryColor },
    { label: "Unique Visitors", count: 43210, pct: 33.6, color: "#3b82f6" },
    { label: "Engaged (>30s)", count: 18640, pct: 14.5, color: "#8b5cf6" },
    { label: "Clicked CTA", count: 6120, pct: 4.8, color: "#f59e0b" },
    { label: "Converted", count: 890, pct: 0.7, color: "#10b981" },
  ];

  const [sourceHovered, setSourceHovered] = useState<string | null>(null);
  const [sourceSelected, setSourceSelected] = useState<string | null>(null);
  const activeSource = sourceHovered ?? sourceSelected;

  const [deviceHovered, setDeviceHovered] = useState<string | null>(null);
  const [deviceSelected, setDeviceSelected] = useState<string | null>(null);
  const activeDevice = deviceHovered ?? deviceSelected;

  const activeDeviceData = devices.find((d) => d.label === activeDevice);

  return (
    <div className="p-6 space-y-6 md:p-8">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-neutral-900">Analytics</h1>
          <p className="text-sm text-neutral-500 mt-0.5">
            Traffic and engagement for the selected period.
          </p>
        </div>
        <span className="flex items-center gap-1.5 text-xs text-emerald-600 font-medium mt-1">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          142 live now
        </span>
      </div>

      {/* Metric cards with sparklines */}
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {metrics.map((m) => {
          const Icon = m.icon;
          const isUp = m.trend === "up";
          const TrendIcon = isUp ? TrendingUp : TrendingDown;
          return (
            <Card key={m.label} className="hover:shadow-sm transition-shadow">
              <CardContent className="px-4 py-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-xs font-medium tracking-wide uppercase text-neutral-400">
                      {m.label}
                    </p>
                    <p className="text-xl font-bold leading-none text-neutral-900 mt-1">
                      {m.value}
                    </p>
                  </div>
                  <Sparkline values={m.sparkValues} color={m.sparkColor} />
                </div>
                <div className="flex items-center gap-1">
                  <TrendIcon size={11} className={isUp ? "text-emerald-500" : "text-red-500"} />
                  <span
                    className={`text-[11px] font-medium ${isUp ? "text-emerald-600" : "text-red-600"}`}
                  >
                    {m.change}
                  </span>
                  <span className="text-[11px] text-neutral-400">vs last period</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Dual-line chart + Traffic Sources */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader className="pb-0">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium tracking-wide uppercase text-neutral-400">
                  Traffic Overview
                </p>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-xl font-bold text-neutral-900">{current.total}</span>
                  <span
                    className={`text-xs font-medium ${current.trend === "up" ? "text-emerald-600" : "text-red-600"}`}
                  >
                    {current.change}
                  </span>
                </div>
              </div>
              <div className="flex gap-1 shrink-0">
                {ranges.map((r) => (
                  <Button
                    key={r}
                    size="sm"
                    variant={r === range ? "primary" : "ghost"}
                    onClick={() => setRange(r)}
                  >
                    {r}
                  </Button>
                ))}
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-3 pb-2">
            <TrafficChart data={current.values} prev={current.prev} xLabels={current.labels} primaryColor={primaryColor} bgColor={bgColor} isDark={isDark} />
          </CardContent>
        </Card>

        {/* Traffic Sources with Donut */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <p className="text-xs font-medium tracking-wide uppercase text-neutral-400">
              Traffic Sources
            </p>
            <p className="text-xl font-bold text-neutral-900 mt-0.5">128,450 total</p>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4 mb-4">
              <div className="shrink-0">
                <DonutChart
                  segments={trafficSources.map((s) => ({ value: s.value, color: s.color, label: s.label }))}
                  size={100}
                  active={activeSource}
                  onHover={setSourceHovered}
                  onSelect={(label) => setSourceSelected((prev) => (prev === label ? null : label))}
                />
              </div>
              <div className="flex-1 space-y-2">
                {trafficSources.map((s) => {
                  const isActive = activeSource === s.label;
                  const dimmed = activeSource != null && !isActive;
                  return (
                    <div
                      key={s.label}
                      className="flex items-center justify-between cursor-pointer rounded px-1 py-0.5 -mx-1 transition-colors"
                      style={{ opacity: dimmed ? 0.35 : 1, transition: "opacity 0.2s" }}
                      onMouseEnter={() => setSourceHovered(s.label)}
                      onMouseLeave={() => setSourceHovered(null)}
                      onClick={() => setSourceSelected((prev) => (prev === s.label ? null : s.label))}
                    >
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                        <span className={`text-xs ${isActive ? "font-semibold text-neutral-900" : "text-neutral-600"}`}>
                          {s.label}
                        </span>
                      </div>
                      <span className={`text-xs font-semibold ${isActive ? "text-neutral-900" : "text-neutral-500"}`}>
                        {s.value}%
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3 border-t border-neutral-100 pt-3">
              {trafficSources.map((s) => {
                const Icon = s.icon;
                const isActive = activeSource === s.label;
                const dimmed = activeSource != null && !isActive;
                return (
                  <div
                    key={s.label}
                    style={{ opacity: dimmed ? 0.35 : 1, transition: "opacity 0.2s" }}
                    onMouseEnter={() => setSourceHovered(s.label)}
                    onMouseLeave={() => setSourceHovered(null)}
                    onClick={() => setSourceSelected((prev) => (prev === s.label ? null : s.label))}
                    className="cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-1.5">
                        <Icon size={11} className="text-neutral-400 shrink-0" />
                        <span className="text-xs text-neutral-600">{s.label}</span>
                      </div>
                      <span className="text-xs text-neutral-400">{s.visits}</span>
                    </div>
                    <div className="w-full h-1 bg-neutral-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${s.value}%`, backgroundColor: s.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Conversion Funnel + Top Countries */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium tracking-wide uppercase text-neutral-400">
                  Conversion Funnel
                </p>
                <p className="text-xl font-bold text-neutral-900 mt-0.5">0.69% overall</p>
              </div>
              <Badge variant="info">5 steps</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {funnelSteps.map((step, i) => (
              <div key={step.label}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-neutral-400 w-4">{i + 1}</span>
                    <span className="text-sm font-medium text-neutral-700">{step.label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-neutral-900">
                      {step.count.toLocaleString()}
                    </span>
                    <span className="text-xs text-neutral-400 w-10 text-right">{step.pct}%</span>
                  </div>
                </div>
                <div className="w-full h-2 bg-neutral-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${step.pct}%`, backgroundColor: step.color }}
                  />
                </div>
                {i < funnelSteps.length - 1 && (
                  <div className="flex justify-end mt-1">
                    <span className="text-[10px] text-neutral-400">
                      {((funnelSteps[i + 1].count / step.count) * 100).toFixed(1)}% passed
                      through
                    </span>
                  </div>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium tracking-wide uppercase text-neutral-400">
                  Top Countries
                </p>
                <p className="text-xl font-bold text-neutral-900 mt-0.5">128,450 total visits</p>
              </div>
              <Badge variant="neutral">{countries.length} countries</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {countries.map((c) => (
              <div key={c.name}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-base leading-none">{c.flag}</span>
                    <span className="text-sm font-medium text-neutral-700">{c.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-neutral-400">{c.visits}</span>
                    <span className="text-xs font-semibold text-neutral-900 w-9 text-right">
                      {c.pct}%
                    </span>
                  </div>
                </div>
                <div className="w-full h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-neutral-900 transition-all duration-500"
                    style={{ width: `${c.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Top Pages + Device Breakdown */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium tracking-wide uppercase text-neutral-400">
                  Top Pages
                </p>
                <p className="text-sm text-neutral-500 mt-0.5">By page views this period</p>
              </div>
              <Badge variant="neutral">{topPages.length} pages</Badge>
            </div>
          </CardHeader>
          <CardContent className="px-0 pb-0">
            <Table columns={topPageColumns} data={topPages} />
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <p className="text-xs font-medium tracking-wide uppercase text-neutral-400">Devices</p>
            <p className="text-xl font-bold text-neutral-900 mt-0.5">43,210 visitors</p>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center mb-5">
              <div className="relative">
                <DonutChart
                  segments={devices.map((d) => ({ value: d.value, color: d.color, label: d.label }))}
                  size={130}
                  active={activeDevice}
                  onHover={setDeviceHovered}
                  onSelect={(label) => setDeviceSelected((prev) => (prev === label ? null : label))}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  {activeDeviceData ? (
                    <>
                      <span
                        className="text-sm font-bold leading-none"
                        style={{ color: activeDeviceData.color }}
                      >
                        {activeDeviceData.value}%
                      </span>
                      <span className="text-[10px] text-neutral-500 mt-0.5">
                        {activeDeviceData.label}
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="text-sm font-bold text-neutral-900">43.2k</span>
                      <span className="text-[10px] text-neutral-400">visitors</span>
                    </>
                  )}
                </div>
              </div>
            </div>
            <div className="space-y-3">
              {devices.map((d) => {
                const Icon = d.icon;
                const isActive = activeDevice === d.label;
                const dimmed = activeDevice != null && !isActive;
                return (
                  <div
                    key={d.label}
                    className="flex items-center justify-between cursor-pointer rounded px-1 py-0.5 -mx-1"
                    style={{ opacity: dimmed ? 0.35 : 1, transition: "opacity 0.2s" }}
                    onMouseEnter={() => setDeviceHovered(d.label)}
                    onMouseLeave={() => setDeviceHovered(null)}
                    onClick={() => setDeviceSelected((prev) => (prev === d.label ? null : d.label))}
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: d.color }} />
                      <Icon size={12} className="text-neutral-400 shrink-0" />
                      <span className={`text-sm ${isActive ? "font-semibold text-neutral-900" : "font-medium text-neutral-700"}`}>
                        {d.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-neutral-400">{d.visitors}</span>
                      <span className="text-xs font-bold text-neutral-900 w-8 text-right">
                        {d.value}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
