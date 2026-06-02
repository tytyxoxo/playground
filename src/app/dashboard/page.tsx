import React from "react";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { Table } from "@/components/ui/Table";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  ShoppingCart,
  Activity,
} from "lucide-react";

const stats = [
  {
    label: "Total Revenue",
    value: "$45,231",
    change: "+20.1%",
    trend: "up",
    icon: DollarSign,
    sub: "from last month",
  },
  {
    label: "Active Users",
    value: "12,234",
    change: "+19%",
    trend: "up",
    icon: Users,
    sub: "from last month",
  },
  {
    label: "New Orders",
    value: "2,350",
    change: "+180.1%",
    trend: "up",
    icon: ShoppingCart,
    sub: "from last month",
  },
  {
    label: "Bounce Rate",
    value: "38.4%",
    change: "-4.2%",
    trend: "down",
    icon: Activity,
    sub: "from last month",
  },
];

interface Transaction {
  id: string;
  customer: string;
  email: string;
  amount: string;
  status: "success" | "pending" | "failed";
  date: string;
}

const transactions: Transaction[] = [
  { id: "#INV-001", customer: "Alice Johnson", email: "alice@example.com", amount: "$240.00", status: "success", date: "May 19, 2026" },
  { id: "#INV-002", customer: "Bob Smith", email: "bob@example.com", amount: "$119.00", status: "pending", date: "May 18, 2026" },
  { id: "#INV-003", customer: "Carol White", email: "carol@example.com", amount: "$550.00", status: "success", date: "May 18, 2026" },
  { id: "#INV-004", customer: "David Lee", email: "david@example.com", amount: "$85.00", status: "failed", date: "May 17, 2026" },
  { id: "#INV-005", customer: "Eva Green", email: "eva@example.com", amount: "$320.00", status: "success", date: "May 17, 2026" },
];

const statusVariant: Record<string, "success" | "warning" | "danger"> = {
  success: "success",
  pending: "warning",
  failed: "danger",
};

const transactionColumns = [
  {
    header: "Invoice",
    accessor: (row: Transaction) => (
      <span className="font-mono text-xs text-neutral-500">{row.id}</span>
    ),
  },
  {
    header: "Customer",
    accessor: (row: Transaction) => (
      <div className="flex items-center gap-2.5">
        <Avatar name={row.customer} size="sm" />
        <div>
          <p className="font-medium text-neutral-900 text-sm">{row.customer}</p>
          <p className="text-xs text-neutral-400">{row.email}</p>
        </div>
      </div>
    ),
  },
  {
    header: "Amount",
    accessor: (row: Transaction) => (
      <span className="font-semibold text-neutral-900">{row.amount}</span>
    ),
  },
  {
    header: "Status",
    accessor: (row: Transaction) => (
      <Badge variant={statusVariant[row.status]}>
        {row.status.charAt(0).toUpperCase() + row.status.slice(1)}
      </Badge>
    ),
  },
  {
    header: "Date",
    accessor: "date" as keyof Transaction,
  },
];

export default function DashboardPage() {
  return (
    <div className="p-6 md:p-8 space-y-8">
      {/* Page Title */}
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-neutral-900">Overview</h1>
        <p className="text-sm text-neutral-500 mt-0.5">Welcome back, Admin. Here's what's happening.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          const isUp = stat.trend === "up";
          const TrendIcon = isUp ? TrendingUp : TrendingDown;
          return (
            <Card key={stat.label} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-5">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-neutral-500 uppercase tracking-wide">{stat.label}</p>
                    <p className="text-2xl font-bold text-neutral-900">{stat.value}</p>
                  </div>
                  <div className="h-9 w-9 rounded-md bg-neutral-100 flex items-center justify-center shrink-0">
                    <Icon size={17} className="text-neutral-600" />
                  </div>
                </div>
                <div className="flex items-center gap-1.5 mt-3">
                  <TrendIcon
                    size={13}
                    className={isUp ? "text-emerald-500" : "text-red-500"}
                  />
                  <span className={`text-xs font-medium ${isUp ? "text-emerald-600" : "text-red-600"}`}>
                    {stat.change}
                  </span>
                  <span className="text-xs text-neutral-400">{stat.sub}</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Transactions Table */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-neutral-900">Recent Transactions</h2>
              <p className="text-xs text-neutral-500 mt-0.5">Latest 5 orders from your store.</p>
            </div>
            <Badge variant="info">5 records</Badge>
          </div>
        </CardHeader>
        <CardContent className="px-0 pb-0">
          <Table columns={transactionColumns} data={transactions} />
        </CardContent>
      </Card>
    </div>
  );
}
