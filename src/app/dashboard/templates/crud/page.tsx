"use client";

import React, { useState, useMemo } from "react";
import {
  Card,
  CardHeader,
  CardContent,
  Button,
  Input,
  Select,
  Badge,
  Avatar,
  Table,
  Modal,
  Pagination,
  DropdownMenu,
  EmptyState,
  Checkbox,
} from "@/components/ui";
import { useToast, Toaster } from "@/components/ui";
import {
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Pencil,
  Trash2,
  Download,
  UserPlus,
  RefreshCw,
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────
type Role = "Admin" | "Editor" | "Viewer";
type Status = "active" | "inactive" | "pending";

interface Member {
  id: number;
  name: string;
  email: string;
  role: Role;
  status: Status;
  joined: string;
}

// ─── Seed data ───────────────────────────────────────────────────
const SEED: Member[] = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice@example.com",
    role: "Admin",
    status: "active",
    joined: "Jan 12, 2026",
  },
  {
    id: 2,
    name: "Bob Smith",
    email: "bob@example.com",
    role: "Editor",
    status: "active",
    joined: "Feb 3, 2026",
  },
  {
    id: 3,
    name: "Carol White",
    email: "carol@example.com",
    role: "Viewer",
    status: "inactive",
    joined: "Feb 18, 2026",
  },
  {
    id: 4,
    name: "David Lee",
    email: "david@example.com",
    role: "Editor",
    status: "pending",
    joined: "Mar 7, 2026",
  },
  {
    id: 5,
    name: "Eva Green",
    email: "eva@example.com",
    role: "Admin",
    status: "active",
    joined: "Mar 22, 2026",
  },
  {
    id: 6,
    name: "Frank Hill",
    email: "frank@example.com",
    role: "Viewer",
    status: "active",
    joined: "Apr 1, 2026",
  },
  {
    id: 7,
    name: "Grace Kim",
    email: "grace@example.com",
    role: "Editor",
    status: "pending",
    joined: "Apr 14, 2026",
  },
  {
    id: 8,
    name: "Henry Park",
    email: "henry@example.com",
    role: "Viewer",
    status: "active",
    joined: "Apr 20, 2026",
  },
  {
    id: 9,
    name: "Iris Chen",
    email: "iris@example.com",
    role: "Editor",
    status: "inactive",
    joined: "May 2, 2026",
  },
  {
    id: 10,
    name: "James Wilson",
    email: "james@example.com",
    role: "Viewer",
    status: "active",
    joined: "May 10, 2026",
  },
  {
    id: 11,
    name: "Karen Moore",
    email: "karen@example.com",
    role: "Editor",
    status: "pending",
    joined: "May 12, 2026",
  },
  {
    id: 12,
    name: "Leo Martinez",
    email: "leo@example.com",
    role: "Viewer",
    status: "active",
    joined: "May 15, 2026",
  },
];

const STATUS_VARIANT: Record<Status, "success" | "neutral" | "warning"> = {
  active: "success",
  inactive: "neutral",
  pending: "warning",
};

const ROLES: Role[] = ["Admin", "Editor", "Viewer"];
const STATUSES: Status[] = ["active", "inactive", "pending"];
const PAGE_SIZE = 5;

const emptyForm = {
  name: "",
  email: "",
  role: "Viewer" as Role,
  status: "active" as Status,
};

// ─── Page ────────────────────────────────────────────────────────
export default function CrudAdminPage() {
  const { toast, toasts, dismiss } = useToast();

  const [members, setMembers] = useState<Member[]>(SEED);
  const [search, setSearch] = useState("");
  const [filterRole, setFilterRole] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<number[]>([]);

  const [modal, setModal] = useState<"add" | "edit" | "delete" | null>(null);
  const [editing, setEditing] = useState<Member | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState<Member | null>(null);

  // ── Filtering ───────────────────────────────────────────────────
  const filtered = useMemo(() => {
    return members.filter((m) => {
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q);
      const matchRole = !filterRole || m.role === filterRole;
      const matchStatus = !filterStatus || m.status === filterStatus;
      return matchSearch && matchRole && matchStatus;
    });
  }, [members, search, filterRole, filterStatus]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const pageIds = paginated.map((m) => m.id);
  const allChecked =
    pageIds.length > 0 && pageIds.every((id) => selected.includes(id));

  const toggleAll = () =>
    setSelected((prev) =>
      allChecked
        ? prev.filter((id) => !pageIds.includes(id))
        : [...new Set([...prev, ...pageIds])],
    );

  const toggleOne = (id: number) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );

  const resetPage = () => setPage(1);

  // ── CRUD ────────────────────────────────────────────────────────
  const openAdd = () => {
    setForm(emptyForm);
    setModal("add");
  };

  const openEdit = (m: Member) => {
    setEditing(m);
    setForm({ name: m.name, email: m.email, role: m.role, status: m.status });
    setModal("edit");
  };

  const openDelete = (m: Member) => {
    setDeleteTarget(m);
    setModal("delete");
  };

  const handleSave = () => {
    if (modal === "add") {
      const next: Member = {
        ...form,
        id: Date.now(),
        joined: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
      };
      setMembers((p) => [next, ...p]);
      toast({
        variant: "success",
        title: "Member added",
        description: `${form.name} has been added.`,
      });
    } else if (modal === "edit" && editing) {
      setMembers((p) =>
        p.map((m) => (m.id === editing.id ? { ...m, ...form } : m)),
      );
      toast({
        variant: "success",
        title: "Member updated",
        description: `${form.name} has been updated.`,
      });
    }
    setModal(null);
    resetPage();
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    setMembers((p) => p.filter((m) => m.id !== deleteTarget.id));
    setSelected((p) => p.filter((id) => id !== deleteTarget.id));
    toast({
      variant: "danger",
      title: "Member removed",
      description: `${deleteTarget.name} has been removed.`,
    });
    setModal(null);
  };

  const handleBulkDelete = () => {
    setMembers((p) => p.filter((m) => !selected.includes(m.id)));
    toast({ variant: "danger", title: `${selected.length} members removed` });
    setSelected([]);
    resetPage();
  };

  // ── Table columns ───────────────────────────────────────────────
  const columns = [
    {
      header: "",
      accessor: (row: Member) => (
        <Checkbox
          checked={selected.includes(row.id)}
          onChange={() => toggleOne(row.id)}
        />
      ),
    },
    {
      header: "Member",
      accessor: (row: Member) => (
        <div className="flex items-center gap-3">
          <Avatar name={row.name} size="sm" />
          <div>
            <p className="text-sm font-medium text-neutral-900">{row.name}</p>
            <p className="text-xs text-neutral-400">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      header: "Role",
      accessor: (row: Member) => (
        <span className="text-sm text-neutral-600">{row.role}</span>
      ),
    },
    {
      header: "Status",
      accessor: (row: Member) => (
        <Badge variant={STATUS_VARIANT[row.status]}>
          {row.status.charAt(0).toUpperCase() + row.status.slice(1)}
        </Badge>
      ),
    },
    {
      header: "Joined",
      accessor: (row: Member) => (
        <span className="text-sm text-neutral-500">{row.joined}</span>
      ),
    },
    {
      header: "",
      accessor: (row: Member) => (
        <DropdownMenu
          trigger={
            <button className="p-1.5 rounded-md hover:bg-neutral-100 text-neutral-400 hover:text-neutral-700 transition-colors">
              <MoreHorizontal size={15} />
            </button>
          }
          items={[
            { label: "Edit", icon: Pencil, onClick: () => openEdit(row) },
            {
              label: "Delete",
              icon: Trash2,
              onClick: () => openDelete(row),
              variant: "danger",
              separator: true,
            },
          ]}
        />
      ),
    },
  ];

  const isFormValid = form.name.trim() && form.email.trim();

  return (
    <>
      <Toaster toasts={toasts} onDismiss={dismiss} position="top-right" />

      <div className="p-6 space-y-6 md:p-8">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-neutral-900">
              Team Members
            </h1>
            <p className="text-sm text-neutral-500 mt-0.5">
              Manage access and roles for your team.
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="flex items-center gap-1.5"
            >
              <Download size={13} /> Export
            </Button>
            <Button
              size="sm"
              className="flex items-center gap-1.5"
              onClick={openAdd}
            >
              <UserPlus size={14} /> Invite Member
            </Button>
          </div>
        </div>

        {/* Stats strip */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Total", value: members.length },
            {
              label: "Active",
              value: members.filter((m) => m.status === "active").length,
            },
            {
              label: "Pending",
              value: members.filter((m) => m.status === "pending").length,
            },
          ].map((s) => (
            <Card key={s.label}>
              <CardContent className="pt-4 pb-4">
                <p className="text-xs font-medium tracking-wide uppercase text-neutral-500">
                  {s.label}
                </p>
                <p className="text-2xl font-bold text-neutral-900 mt-0.5">
                  {s.value}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filters + table */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="flex-1">
                <Input
                  placeholder="Search by name or email…"
                  leftIcon={<Search size={13} />}
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    resetPage();
                  }}
                />
              </div>
              <div className="flex gap-2 shrink-0">
                <Select
                  placeholder="All roles"
                  options={ROLES.map((r) => ({ label: r, value: r }))}
                  value={filterRole}
                  onChange={(v) => {
                    setFilterRole(v);
                    resetPage();
                  }}
                />
                <Select
                  placeholder="All status"
                  options={STATUSES.map((s) => ({
                    label: s.charAt(0).toUpperCase() + s.slice(1),
                    value: s,
                  }))}
                  value={filterStatus}
                  onChange={(v) => {
                    setFilterStatus(v);
                    resetPage();
                  }}
                />
                {(filterRole || filterStatus || search) && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="flex items-center gap-1.5 shrink-0"
                    onClick={() => {
                      setSearch("");
                      setFilterRole("");
                      setFilterStatus("");
                      resetPage();
                    }}
                  >
                    <RefreshCw size={12} /> Reset
                  </Button>
                )}
              </div>
            </div>

            {/* Bulk actions */}
            {selected.length > 0 && (
              <div className="flex items-center justify-between px-3 py-2 mt-2 border rounded-lg bg-neutral-50 border-neutral-200">
                <div className="flex items-center gap-3">
                  <Checkbox checked={allChecked} onChange={toggleAll} />
                  <span className="text-sm font-medium text-neutral-700">
                    {selected.length} selected
                  </span>
                </div>
                <Button
                  variant="danger"
                  size="sm"
                  className="flex items-center gap-1.5"
                  onClick={handleBulkDelete}
                >
                  <Trash2 size={13} /> Delete selected
                </Button>
              </div>
            )}
          </CardHeader>

          <CardContent className="px-0 pb-0">
            {paginated.length === 0 ? (
              <div className="py-8">
                <EmptyState
                  icon={Filter}
                  title="No members found"
                  description="Try adjusting your search or filters."
                  action={
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setSearch("");
                        setFilterRole("");
                        setFilterStatus("");
                      }}
                    >
                      Clear filters
                    </Button>
                  }
                />
              </div>
            ) : (
              <Table columns={columns} data={paginated} />
            )}
          </CardContent>

          {filtered.length > PAGE_SIZE && (
            <div className="flex items-center justify-between px-4 py-3 border-t border-neutral-100">
              <p className="text-xs text-neutral-400">
                Showing {(page - 1) * PAGE_SIZE + 1}–
                {Math.min(page * PAGE_SIZE, filtered.length)} of{" "}
                {filtered.length} members
              </p>
              <Pagination
                page={page}
                totalPages={totalPages}
                onChange={setPage}
              />
            </div>
          )}
        </Card>
      </div>

      {/* ── Add / Edit Modal ──────────────────────────────────────── */}
      <Modal
        open={modal === "add" || modal === "edit"}
        onClose={() => setModal(null)}
        title={modal === "add" ? "Invite Member" : "Edit Member"}
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={() => setModal(null)}>
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={!isFormValid}>
              {modal === "add" ? "Send Invite" : "Save Changes"}
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input
            label="Full name"
            placeholder="Alice Johnson"
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
          />
          <Input
            label="Email address"
            type="email"
            placeholder="alice@example.com"
            value={form.email}
            onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
          />
          <Select
            label="Role"
            options={ROLES.map((r) => ({ label: r, value: r }))}
            value={form.role}
            onChange={(v) => setForm((p) => ({ ...p, role: v as Role }))}
          />
          <Select
            label="Status"
            options={STATUSES.map((s) => ({
              label: s.charAt(0).toUpperCase() + s.slice(1),
              value: s,
            }))}
            value={form.status}
            onChange={(v) => setForm((p) => ({ ...p, status: v as Status }))}
          />
        </div>
      </Modal>

      {/* ── Delete Confirm Modal ─────────────────────────────────── */}
      <Modal
        open={modal === "delete"}
        onClose={() => setModal(null)}
        title="Remove Member"
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={() => setModal(null)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleDelete}>
              Remove
            </Button>
          </>
        }
      >
        <p className="text-sm text-neutral-600">
          Are you sure you want to remove{" "}
          <span className="font-semibold text-neutral-900">
            {deleteTarget?.name}
          </span>
          ? This action cannot be undone.
        </p>
      </Modal>
    </>
  );
}
