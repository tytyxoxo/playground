"use client";

import React, { useState, useMemo } from "react";
import {
  Avatar,
  Badge,
  Button,
  Input,
  Modal,
  Textarea,
  Checkbox,
  Pagination,
  EmptyState,
} from "@/components/ui";
import { useToast, Toaster } from "@/components/ui";
import {
  Search,
  Star,
  Trash2,
  RefreshCw,
  Send,
  Paperclip,
  PenSquare,
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────
interface Message {
  id: number;
  sender: string;
  email: string;
  subject: string;
  preview: string;
  time: string;
  read: boolean;
  starred: boolean;
  label?: "work" | "personal" | "finance";
}

// ─── Seed data ───────────────────────────────────────────────────
const SEED: Message[] = [
  {
    id: 1,
    sender: "Alice Johnson",
    email: "alice@example.com",
    subject: "Q2 Report — Final Draft",
    preview:
      "Hi team, attaching the final draft of the Q2 report for your review...",
    time: "9:41 AM",
    read: false,
    starred: true,
    label: "work",
  },
  {
    id: 2,
    sender: "Bob Smith",
    email: "bob@acme.com",
    subject: "Re: Design System Meeting",
    preview:
      "Thanks for the notes! I'll sync with the team about the component library updates...",
    time: "8:30 AM",
    read: false,
    starred: false,
    label: "work",
  },
  {
    id: 3,
    sender: "Carol White",
    email: "carol@example.com",
    subject: "Weekend plans 🎉",
    preview:
      "Hey! Are you free on Saturday? We're planning a small get-together...",
    time: "Yesterday",
    read: true,
    starred: false,
    label: "personal",
  },
  {
    id: 4,
    sender: "David Lee",
    email: "david@finance.io",
    subject: "Invoice #4821 — Due Reminder",
    preview:
      "This is a reminder that Invoice #4821 for $2,400 is due on June 1st...",
    time: "Yesterday",
    read: true,
    starred: false,
    label: "finance",
  },
  {
    id: 5,
    sender: "Eve Martinez",
    email: "eve@design.co",
    subject: "Figma file updated",
    preview:
      "I've updated the main component file. Changes include new button variants and spacing...",
    time: "Mon",
    read: true,
    starred: true,
    label: "work",
  },
  {
    id: 6,
    sender: "Frank Brown",
    email: "frank@ops.team",
    subject: "Server maintenance tonight",
    preview:
      "Please be aware that we'll have a 30-minute maintenance window at 2:00 AM UTC...",
    time: "Mon",
    read: true,
    starred: false,
    label: "work",
  },
  {
    id: 7,
    sender: "Grace Kim",
    email: "grace@example.com",
    subject: "Book recommendation",
    preview:
      "You mentioned you were looking for something to read. I just finished 'Atomic Habits'...",
    time: "Sun",
    read: false,
    starred: false,
    label: "personal",
  },
  {
    id: 8,
    sender: "Henry Park",
    email: "henry@payroll.com",
    subject: "May salary slip",
    preview:
      "Your May salary slip is now available. Please log in to the HR portal to download...",
    time: "Sun",
    read: true,
    starred: false,
    label: "finance",
  },
  {
    id: 9,
    sender: "Isla Thompson",
    email: "isla@design.co",
    subject: "New component PR ready for review",
    preview:
      "I've opened PR #147 with the new Modal and Toast components. Would love your feedback!",
    time: "Sat",
    read: false,
    starred: true,
    label: "work",
  },
  {
    id: 10,
    sender: "Jake Wilson",
    email: "jake@example.com",
    subject: "Coffee catch up?",
    preview:
      "It's been a while! Would love to grab coffee next week if you're free in the afternoon...",
    time: "Fri",
    read: true,
    starred: false,
    label: "personal",
  },
  {
    id: 11,
    sender: "Kate Anderson",
    email: "kate@example.com",
    subject: "Subscription renewal",
    preview:
      "Your annual subscription to Figma Professional will renew on June 15th...",
    time: "Fri",
    read: true,
    starred: false,
    label: "finance",
  },
  {
    id: 12,
    sender: "Liam Nguyen",
    email: "liam@startup.io",
    subject: "Partnership proposal",
    preview:
      "Hi! I'm reaching out regarding a potential collaboration between our teams. We believe...",
    time: "Thu",
    read: true,
    starred: false,
    label: "work",
  },
];

const PAGE_SIZE = 6;

const labelVariant: Record<string, "info" | "success" | "warning"> = {
  work: "info",
  personal: "success",
  finance: "warning",
};

// ─── Compose Modal ────────────────────────────────────────────────
function ComposeModal({
  open,
  onClose,
  onSend,
}: {
  open: boolean;
  onClose: () => void;
  onSend: () => void;
}) {
  const [to, setTo] = useState("");
  const [sub, setSub] = useState("");
  const [body, setBody] = useState("");

  const handleSend = () => {
    onSend();
    setTo("");
    setSub("");
    setBody("");
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="New Message"
      size="lg"
      footer={
        <div className="flex items-center justify-between w-full">
          <button className="transition-colors text-neutral-400 hover:text-neutral-600">
            <Paperclip size={16} />
          </button>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={onClose}>
              Discard
            </Button>
            <Button size="sm" onClick={handleSend}>
              <Send size={13} className="mr-1.5" /> Send
            </Button>
          </div>
        </div>
      }
    >
      <div className="space-y-3">
        <Input
          placeholder="To"
          value={to}
          onChange={(e) => setTo(e.target.value)}
        />
        <Input
          placeholder="Subject"
          value={sub}
          onChange={(e) => setSub(e.target.value)}
        />
        <Textarea
          placeholder="Write your message…"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={6}
        />
      </div>
    </Modal>
  );
}

// ─── Message Row ──────────────────────────────────────────────────
function MessageRow({
  msg,
  selected,
  onSelect,
  onStar,
  onDelete,
}: {
  msg: Message;
  selected: boolean;
  onSelect: (id: number, v: boolean) => void;
  onStar: (id: number) => void;
  onDelete: (id: number) => void;
}) {
  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 border-b border-neutral-100 hover:bg-neutral-50 transition-colors group ${
        !msg.read ? "bg-blue-50/30 dark:bg-blue-950/20" : ""
      }`}
    >
      <Checkbox
        checked={selected}
        onChange={(v) => onSelect(msg.id, v)}
        className="shrink-0"
      />
      <button
        onClick={() => onStar(msg.id)}
        className={`shrink-0 transition-colors ${msg.starred ? "text-amber-400" : "text-neutral-200 hover:text-amber-300"}`}
      >
        <Star size={15} fill={msg.starred ? "currentColor" : "none"} />
      </button>
      <Avatar name={msg.sender} size="sm" className="shrink-0" />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span
            className={`text-sm truncate ${!msg.read ? "font-semibold text-neutral-900" : "font-medium text-neutral-700"}`}
          >
            {msg.sender}
          </span>
          {msg.label && (
            <Badge
              variant={labelVariant[msg.label]}
              className="capitalize shrink-0"
            >
              {msg.label}
            </Badge>
          )}
          {!msg.read && (
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0" />
          )}
        </div>
        <p className="text-xs truncate text-neutral-500">
          <span className={!msg.read ? "font-medium text-neutral-700" : ""}>
            {msg.subject}
          </span>
          {" — "}
          {msg.preview}
        </p>
      </div>
      <div className="flex items-center gap-2 ml-2 shrink-0">
        <span className="text-xs text-neutral-400 group-hover:hidden">
          {msg.time}
        </span>
        <button
          onClick={() => onDelete(msg.id)}
          className="items-center justify-center hidden w-6 h-6 transition-colors rounded group-hover:flex text-neutral-400 hover:text-red-500 hover:bg-red-50"
        >
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────
export default function InboxPage() {
  const { toasts, toast, dismiss } = useToast();
  const [messages, setMessages] = useState<Message[]>(SEED);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [page, setPage] = useState(1);
  const [compose, setCompose] = useState(false);

  const filtered = useMemo(() => {
    let list = messages;
    if (activeTab === "unread") list = list.filter((m) => !m.read);
    if (activeTab === "starred") list = list.filter((m) => m.starred);
    if (search.trim())
      list = list.filter(
        (m) =>
          m.sender.toLowerCase().includes(search.toLowerCase()) ||
          m.subject.toLowerCase().includes(search.toLowerCase()),
      );
    return list;
  }, [messages, activeTab, search]);

  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const allSelectedOnPage =
    paginated.length > 0 && paginated.every((m) => selected.has(m.id));

  const toggleSelectAll = (v: boolean) => {
    setSelected((prev) => {
      const next = new Set(prev);
      paginated.forEach((m) => (v ? next.add(m.id) : next.delete(m.id)));
      return next;
    });
  };

  const toggleSelect = (id: number, v: boolean) => {
    setSelected((prev) => {
      const next = new Set(prev);
      v ? next.add(id) : next.delete(id);
      return next;
    });
  };

  const toggleStar = (id: number) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, starred: !m.starred } : m)),
    );
  };

  const deleteMessage = (id: number) => {
    setMessages((prev) => prev.filter((m) => m.id !== id));
    toast({ title: "Message deleted", variant: "success" });
  };

  const deleteSelected = () => {
    const ids = selected;
    setMessages((prev) => prev.filter((m) => !ids.has(m.id)));
    setSelected(new Set());
    toast({
      title: `${ids.size} message${ids.size > 1 ? "s" : ""} deleted`,
      variant: "success",
    });
  };

  const counts = {
    unread: messages.filter((m) => !m.read).length,
    starred: messages.filter((m) => m.starred).length,
  };

  const tabs = [
    { id: "all", label: "All", count: messages.length },
    { id: "unread", label: "Unread", count: counts.unread },
    { id: "starred", label: "Starred", count: counts.starred },
  ];

  return (
    <div className="max-w-5xl p-6 mx-auto md:p-8">
      <Toaster toasts={toasts} onDismiss={dismiss} />
      <ComposeModal
        open={compose}
        onClose={() => setCompose(false)}
        onSend={() => toast({ title: "Message sent", variant: "success" })}
      />

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-neutral-900">
            Inbox
          </h1>
          <p className="text-sm text-neutral-500 mt-0.5">
            {counts.unread} unread messages
          </p>
        </div>
        <Button onClick={() => setCompose(true)}>
          <PenSquare size={14} className="mr-1.5" /> Compose
        </Button>
      </div>

      {/* Search + bulk actions */}
      <div className="flex items-center gap-3 mb-4">
        <div className="flex-1">
          <Input
            placeholder="Search messages…"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            leftIcon={<Search size={14} className="text-neutral-400" />}
          />
        </div>
        {selected.size > 0 && (
          <Button variant="danger" size="sm" onClick={deleteSelected}>
            <Trash2 size={13} className="mr-1.5" />
            Delete ({selected.size})
          </Button>
        )}
        <Button variant="ghost" size="sm" onClick={() => setMessages(SEED)}>
          <RefreshCw size={13} />
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id);
              setPage(1);
              setSelected(new Set());
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors ${
              activeTab === tab.id
                ? "border-neutral-900 text-neutral-900"
                : "border-transparent text-neutral-500 hover:text-neutral-900 hover:border-neutral-300"
            }`}
          >
            {tab.label}
            {tab.count !== undefined && (
              <span
                className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${
                  activeTab === tab.id
                    ? "bg-neutral-900 text-white"
                    : "bg-neutral-200 text-neutral-500"
                }`}
              >
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Message list */}
      <div className="mt-0 overflow-hidden bg-white border border-neutral-200 rounded-tr-xl rounded-b-xl">
        {/* Bulk select header */}
        <div className="flex items-center gap-3 px-4 py-2.5 border-b border-neutral-200 bg-neutral-50">
          <Checkbox
            checked={allSelectedOnPage}
            indeterminate={selected.size > 0 && !allSelectedOnPage}
            onChange={toggleSelectAll}
          />
          <span className="text-xs text-neutral-400">
            {selected.size > 0
              ? `${selected.size} selected`
              : `${filtered.length} messages`}
          </span>
        </div>

        {paginated.length === 0 ? (
          <div className="py-12">
            <EmptyState
              title="No messages"
              description={
                search ? "Try a different search term." : "Your inbox is empty."
              }
            />
          </div>
        ) : (
          paginated.map((msg) => (
            <MessageRow
              key={msg.id}
              msg={msg}
              selected={selected.has(msg.id)}
              onSelect={toggleSelect}
              onStar={toggleStar}
              onDelete={deleteMessage}
            />
          ))
        )}
      </div>

      {/* Pagination */}
      {filtered.length > PAGE_SIZE && (
        <div className="flex justify-end mt-4">
          <Pagination
            page={page}
            totalPages={Math.ceil(filtered.length / PAGE_SIZE)}
            onChange={setPage}
          />
        </div>
      )}
    </div>
  );
}
