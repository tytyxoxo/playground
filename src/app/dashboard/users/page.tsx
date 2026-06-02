"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { Table } from "@/components/ui/Table";
import { Button } from "@/components/ui/Button";
import { DropdownMenu } from "@/components/ui/DropdownMenu";
import { Input } from "@/components/ui/Input";
import { UserPlus, MoreHorizontal, Pencil, Trash2, Search } from "lucide-react";

interface User {
  name: string;
  email: string;
  role: string;
  status: "active" | "inactive" | "pending";
  joined: string;
}

const initialUsers: User[] = [
  { name: "Alice Johnson", email: "alice@example.com", role: "Admin",  status: "active",   joined: "Jan 12, 2026" },
  { name: "Bob Smith",     email: "bob@example.com",   role: "Editor", status: "active",   joined: "Feb 3, 2026"  },
  { name: "Carol White",   email: "carol@example.com", role: "Viewer", status: "inactive", joined: "Feb 18, 2026" },
  { name: "David Lee",     email: "david@example.com", role: "Editor", status: "pending",  joined: "Mar 7, 2026"  },
  { name: "Eva Green",     email: "eva@example.com",   role: "Admin",  status: "active",   joined: "Mar 22, 2026" },
  { name: "Frank Hill",    email: "frank@example.com", role: "Viewer", status: "active",   joined: "Apr 1, 2026"  },
  { name: "Grace Kim",     email: "grace@example.com", role: "Editor", status: "pending",  joined: "Apr 14, 2026" },
];

const statusVariant: Record<string, "success" | "neutral" | "warning"> = {
  active:   "success",
  inactive: "neutral",
  pending:  "warning",
};

export default function UsersPage() {
  const [users, setUsers]     = useState(initialUsers);
  const [search, setSearch]   = useState("");

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  const removeUser = (email: string) =>
    setUsers((prev) => prev.filter((u) => u.email !== email));

  const columns = [
    {
      header: "User",
      accessor: (row: User) => (
        <div className="flex items-center gap-3">
          <Avatar name={row.name} size="sm" />
          <div>
            <p className="font-medium text-neutral-900 text-sm">{row.name}</p>
            <p className="text-xs text-neutral-400">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      header: "Role",
      accessor: (row: User) => (
        <span className="text-sm text-neutral-600">{row.role}</span>
      ),
    },
    {
      header: "Status",
      accessor: (row: User) => (
        <Badge variant={statusVariant[row.status]}>
          {row.status.charAt(0).toUpperCase() + row.status.slice(1)}
        </Badge>
      ),
    },
    {
      header: "Joined",
      accessor: "joined" as keyof User,
    },
    {
      header: "",
      accessor: (row: User) => (
        <DropdownMenu
          trigger={
            <button className="p-1.5 rounded-md hover:bg-neutral-100 text-neutral-400 hover:text-neutral-700 transition-colors">
              <MoreHorizontal size={15} />
            </button>
          }
          items={[
            { label: "Edit",   icon: Pencil, onClick: () => {} },
            { label: "Remove", icon: Trash2, onClick: () => removeUser(row.email), variant: "danger", separator: true },
          ]}
        />
      ),
    },
  ];

  return (
    <div className="p-6 md:p-8 space-y-8">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-neutral-900">Users</h1>
          <p className="text-sm text-neutral-500 mt-0.5">Manage your team members and their roles.</p>
        </div>
        <Button className="flex items-center gap-2">
          <UserPlus size={15} />
          Invite User
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Users",  value: String(users.length)                                    },
          { label: "Active",       value: String(users.filter((u) => u.status === "active").length)  },
          { label: "Pending",      value: String(users.filter((u) => u.status === "pending").length) },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="pt-5">
              <p className="text-xs font-medium text-neutral-500 uppercase tracking-wide">{s.label}</p>
              <p className="text-2xl font-bold text-neutral-900 mt-1">{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Table */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-base font-semibold text-neutral-900">All Users</h2>
            <div className="w-56">
              <Input
                placeholder="Search users…"
                leftIcon={<Search size={13} />}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-0 pb-0">
          <Table columns={columns} data={filtered} />
        </CardContent>
      </Card>
    </div>
  );
}
