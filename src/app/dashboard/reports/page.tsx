import React from "react";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui";
import { Badge } from "@/components/ui";
import { Button } from "@/components/ui";
import { Download, FileText, Calendar } from "lucide-react";

const reports = [
  { name: "Monthly Revenue Report", description: "Full breakdown of revenue, refunds, and net income.", period: "May 2026", size: "2.4 MB", status: "ready" as const, type: "PDF" },
  { name: "User Growth Report", description: "New signups, churn, and monthly active users.", period: "May 2026", size: "1.1 MB", status: "ready" as const, type: "CSV" },
  { name: "Traffic Analytics Export", description: "Page views, sessions, and referral sources.", period: "Apr 2026", size: "3.8 MB", status: "ready" as const, type: "CSV" },
  { name: "Support Ticket Summary", description: "Open, resolved, and escalated tickets.", period: "May 2026", size: "—", status: "generating" as const, type: "PDF" },
  { name: "Q1 Financial Summary", description: "Quarterly P&L statement with projections.", period: "Q1 2026", size: "5.2 MB", status: "ready" as const, type: "PDF" },
];

const statusConfig = {
  ready: { variant: "success" as const, label: "Ready" },
  generating: { variant: "warning" as const, label: "Generating..." },
};

export default function ReportsPage() {
  return (
    <div className="p-6 md:p-8 space-y-8">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-neutral-900">Reports</h1>
          <p className="text-sm text-neutral-500 mt-0.5">Download and manage your generated reports.</p>
        </div>
        <Button className="flex items-center gap-2">
          <FileText size={14} />
          Generate Report
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Reports", value: "5" },
          { label: "Ready to Download", value: "4" },
          { label: "Storage Used", value: "12.5 MB" },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="pt-5">
              <p className="text-xs font-medium text-neutral-500 uppercase tracking-wide">{s.label}</p>
              <p className="text-2xl font-bold text-neutral-900 mt-1">{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Reports List */}
      <div className="space-y-3">
        {reports.map((report) => (
          <Card key={report.name} className="hover:shadow-md transition-shadow">
            <CardContent className="py-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="h-10 w-10 rounded-lg bg-neutral-100 flex items-center justify-center shrink-0">
                    <FileText size={18} className="text-neutral-500" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm font-semibold text-neutral-900 truncate">{report.name}</p>
                      <Badge variant={statusConfig[report.status].variant}>
                        {statusConfig[report.status].label}
                      </Badge>
                      <span className="text-xs font-mono text-neutral-400 bg-neutral-100 px-1.5 py-0.5 rounded">
                        {report.type}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-400 mt-0.5 truncate">{report.description}</p>
                    <div className="flex items-center gap-3 mt-1.5 text-xs text-neutral-400">
                      <span className="flex items-center gap-1"><Calendar size={11} />{report.period}</span>
                      {report.size !== "—" && <span>{report.size}</span>}
                    </div>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="shrink-0 flex items-center gap-1.5"
                  disabled={report.status !== "ready"}
                >
                  <Download size={13} />
                  Download
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
