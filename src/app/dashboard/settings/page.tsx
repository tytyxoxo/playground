"use client";

import React, { useState } from "react";
import { useTheme, type Theme } from "@/components/layout/ThemeContext";
import {
  Avatar,
  Alert,
  Button,
  Input,
  Textarea,
  Select,
  Toggle,
  Checkbox,
  RadioGroup,
  Card,
  CardContent,
  Badge,
  Modal,
} from "@/components/ui";
import { useToast, Toaster } from "@/components/ui";
import {
  Camera,
  Shield,
  Bell,
  Palette,
  User,
  Key,
  Users,
  CreditCard,
  Copy,
  Check,
  Plus,
  Trash2,
  AlertTriangle,
  Download,
  GitBranch,
  Globe,
  Mail,
  ExternalLink,
  LogOut,
} from "lucide-react";

// ─── Section wrapper ──────────────────────────────────────────────
function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid md:grid-cols-[200px_1fr] gap-6 py-6 border-b border-neutral-200 last:border-none last:pb-0 first:pt-2">
      <div>
        <h3 className="text-sm font-semibold text-neutral-900">{title}</h3>
        {description && (
          <p className="mt-1 text-xs leading-relaxed text-neutral-500">
            {description}
          </p>
        )}
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

// ─── Profile Tab ─────────────────────────────────────────────────
const PROFILE_INIT = {
  name: "Admin User",
  email: "admin@example.com",
  bio: "Managing DesignComponent and its wonderful team.",
};

function ProfileTab({ onSave }: { onSave: (msg?: string) => void }) {
  const [name, setName] = useState(PROFILE_INIT.name);
  const [email, setEmail] = useState(PROFILE_INIT.email);
  const [bio, setBio] = useState(PROFILE_INIT.bio);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState("");

  const discard = () => {
    setName(PROFILE_INIT.name);
    setEmail(PROFILE_INIT.email);
    setBio(PROFILE_INIT.bio);
  };

  return (
    <div>
      <Section
        title="Personal info"
        description="Your name and profile picture appear in the interface and emails."
      >
        <div className="flex items-center gap-4">
          <div className="relative shrink-0">
            <Avatar name={name} size="lg" />
            <button
              onClick={() => onSave("Photo updated")}
              className="absolute flex items-center justify-center w-6 h-6 text-white transition-colors rounded-full -bottom-1 -right-1 bg-neutral-900 hover:bg-neutral-700"
            >
              <Camera size={11} />
            </button>
          </div>
          <div>
            <p className="text-sm font-medium text-neutral-900">{name}</p>
            <p className="text-xs text-neutral-500">{email}</p>
            <button
              onClick={() => onSave("Photo removed")}
              className="mt-1 text-xs underline transition-colors text-neutral-500 hover:text-neutral-900"
            >
              Remove photo
            </button>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Input
            label="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <Textarea
          label="Bio"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          rows={3}
          className="resize-none"
          hint="Brief description shown on your profile. Max 200 characters."
        />
      </Section>

      <Section
        title="Role & permissions"
        description="Your access level within this workspace."
      >
        <div className="flex items-center justify-between p-3 border rounded-lg border-neutral-200 bg-neutral-50">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 text-white rounded-md bg-neutral-900">
              <Shield size={14} />
            </div>
            <div>
              <p className="text-sm font-medium text-neutral-900">
                Administrator
              </p>
              <p className="text-xs text-neutral-500">
                Full access to all settings and members
              </p>
            </div>
          </div>
          <Badge variant="info" className="whitespace-nowrap shrink-0">
            Current role
          </Badge>
        </div>
      </Section>

      <Section
        title="Danger zone"
        description="Irreversible actions for your account."
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 border rounded-lg border-neutral-200">
            <div>
              <p className="text-sm font-medium text-neutral-900">
                Export account data
              </p>
              <p className="text-xs text-neutral-500 mt-0.5">
                Download a copy of all your data
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onSave("Export started — check your email")}
            >
              <Download size={13} className="mr-1.5" /> Export
            </Button>
          </div>
          <div className="flex items-center justify-between p-3 border border-red-200 rounded-lg bg-red-50">
            <div>
              <p className="text-sm font-medium text-red-700">Delete account</p>
              <p className="text-xs text-red-500 mt-0.5">
                Permanently remove your account and all data
              </p>
            </div>
            <Button
              variant="danger"
              size="sm"
              onClick={() => setShowDeleteModal(true)}
            >
              <Trash2 size={13} className="mr-1.5" /> Delete
            </Button>
          </div>
        </div>
      </Section>

      <div className="flex justify-end gap-2 pt-2">
        <Button variant="ghost" size="sm" onClick={discard}>
          Discard
        </Button>
        <Button size="sm" onClick={() => onSave()}>
          Save changes
        </Button>
      </div>

      <Modal
        open={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false);
          setDeleteConfirm("");
        }}
        title="Delete account"
        size="sm"
        footer={
          <div className="flex justify-end gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setShowDeleteModal(false);
                setDeleteConfirm("");
              }}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              size="sm"
              disabled={deleteConfirm !== "delete my account"}
            >
              Delete permanently
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          <div className="flex items-start gap-3 p-3 border border-red-200 rounded-lg bg-red-50">
            <AlertTriangle size={16} className="shrink-0 mt-0.5 text-red-500" />
            <p className="text-sm text-red-700">
              This action is <strong>irreversible</strong>. All your data,
              settings, and history will be permanently deleted.
            </p>
          </div>
          <Input
            label={`Type "delete my account" to confirm`}
            value={deleteConfirm}
            onChange={(e) => setDeleteConfirm(e.target.value)}
            placeholder="delete my account"
          />
        </div>
      </Modal>
    </div>
  );
}

// ─── Notifications Tab ───────────────────────────────────────────
const NOTIF_INIT = {
  email: true,
  pushNotif: true,
  weekly: false,
  mentions: true,
  updates: true,
  security: true,
  marketing: false,
};

function NotificationsTab({ onSave }: { onSave: () => void }) {
  const [vals, setVals] = useState(NOTIF_INIT);
  const set = (key: keyof typeof NOTIF_INIT) => (v: boolean) =>
    setVals((p) => ({ ...p, [key]: v }));

  return (
    <div>
      <Section
        title="Delivery channels"
        description="Choose how you want to receive notifications."
      >
        <div className="space-y-4">
          <Toggle
            checked={vals.email}
            onChange={set("email")}
            label="Email notifications"
            description="Receive updates and alerts via email"
          />
          <Toggle
            checked={vals.pushNotif}
            onChange={set("pushNotif")}
            label="Push notifications"
            description="Browser push notifications when you're online"
          />
          <Toggle
            checked={vals.weekly}
            onChange={set("weekly")}
            label="Weekly digest"
            description="A summary of activity every Monday morning"
          />
        </div>
      </Section>
      <Section
        title="Activity alerts"
        description="Pick which events trigger a notification."
      >
        <div className="space-y-3">
          <Checkbox
            checked={vals.mentions}
            onChange={set("mentions")}
            label="Mentions & replies"
            description="When someone mentions you in a comment"
          />
          <Checkbox
            checked={vals.updates}
            onChange={set("updates")}
            label="Task updates"
            description="When tasks assigned to you are changed"
          />
          <Checkbox
            checked={vals.security}
            onChange={set("security")}
            label="Security alerts"
            description="New sign-ins and password changes"
          />
          <Checkbox
            checked={vals.marketing}
            onChange={set("marketing")}
            label="Product news & tips"
            description="Announcements about new features"
          />
        </div>
      </Section>
      <div className="flex justify-end gap-2 pt-2">
        <Button variant="ghost" size="sm" onClick={() => setVals(NOTIF_INIT)}>
          Discard
        </Button>
        <Button size="sm" onClick={() => onSave()}>
          Save preferences
        </Button>
      </div>
    </div>
  );
}

// ─── Security Tab ────────────────────────────────────────────────
function SecurityTab({ onSave }: { onSave: (msg?: string) => void }) {
  const [current, setCurrent] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirm, setConfirm] = useState("");
  const [twoFa, setTwoFa] = useState("app");
  const [sessions, setSessions] = useState(true);
  const [connectedGoogle, setConnectedGoogle] = useState(true);
  const [connectedGithub, setConnectedGithub] = useState(false);

  const mismatch =
    newPass.length > 0 && confirm.length > 0 && newPass !== confirm;

  const discard = () => {
    setCurrent("");
    setNewPass("");
    setConfirm("");
  };

  const handleSignOut = () => onSave("Signed out all other sessions");

  return (
    <div>
      <Alert
        variant="info"
        title="Last sign-in: today at 9:41 AM"
        description="From Chrome on macOS · 192.168.1.1"
        className="mb-6"
      />
      <Section
        title="Change password"
        description="Use a strong, unique password at least 8 characters long."
      >
        <Input
          label="Current password"
          type="password"
          value={current}
          onChange={(e) => setCurrent(e.target.value)}
        />
        <Input
          label="New password"
          type="password"
          value={newPass}
          onChange={(e) => setNewPass(e.target.value)}
          hint="Minimum 8 characters."
        />
        <Input
          label="Confirm new password"
          type="password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          error={mismatch ? "Passwords don't match" : undefined}
        />
      </Section>

      <Section
        title="Two-factor authentication"
        description="Add an extra layer of protection to your account."
      >
        <RadioGroup
          name="2fa-method"
          value={twoFa}
          onChange={setTwoFa}
          options={[
            {
              value: "app",
              label: "Authenticator app",
              description: "Use Google Authenticator or Authy",
            },
            {
              value: "sms",
              label: "SMS text message",
              description: "Receive a code on your mobile number",
            },
            {
              value: "none",
              label: "Disabled",
              description: "Not recommended — removes 2FA entirely",
            },
          ]}
        />
      </Section>

      <Section
        title="Connected accounts"
        description="Sign in faster using a third-party provider."
      >
        <div className="space-y-3">
          {[
            {
              id: "google",
              label: "Google",
              icon: Globe,
              handle: connectedGoogle ? "admin@example.com" : null,
              connected: connectedGoogle,
              toggle: () => setConnectedGoogle((v) => !v),
            },
            {
              id: "github",
              label: "GitHub",
              icon: GitBranch,
              handle: connectedGithub ? "@adminuser" : null,
              connected: connectedGithub,
              toggle: () => setConnectedGithub((v) => !v),
            },
          ].map(({ id, label, icon: Icon, handle, connected, toggle }) => (
            <div
              key={id}
              className="flex items-center justify-between p-3 border rounded-lg border-neutral-200"
            >
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-8 h-8 rounded-md bg-neutral-100">
                  <Icon size={16} className="text-neutral-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-900">
                    {label}
                  </p>
                  <p className="text-xs text-neutral-400 mt-0.5">
                    {connected ? handle : "Not connected"}
                  </p>
                </div>
              </div>
              {connected ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={toggle}
                  className="text-red-500 border-red-200 hover:bg-red-50 hover:border-red-300"
                >
                  Disconnect
                </Button>
              ) : (
                <Button variant="primary" size="sm" onClick={toggle}>
                  Connect
                </Button>
              )}
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Active sessions"
        description="Automatically sign out on devices you haven't used recently."
      >
        <Toggle
          checked={sessions}
          onChange={setSessions}
          label="Auto sign-out inactive sessions"
          description="Sessions idle for more than 30 days will be revoked"
        />
        <Button
          variant="ghost"
          size="sm"
          onClick={handleSignOut}
          className="-ml-2 text-red-500 hover:bg-red-50 hover:text-red-700"
        >
          <LogOut size={13} className="mr-1.5" /> Sign out all other sessions
        </Button>
      </Section>

      <div className="flex justify-end gap-2 pt-2">
        <Button variant="ghost" size="sm" onClick={discard}>
          Discard
        </Button>
        <Button size="sm" onClick={() => onSave()}>
          Save security settings
        </Button>
      </div>
    </div>
  );
}

// ─── Appearance Tab ──────────────────────────────────────────────
const APPEAR_INIT: { theme: Theme; density: string; lang: string; tz: string; compact: boolean; animations: boolean } = {
  theme: "light",
  density: "comfortable",
  lang: "en",
  tz: "Asia/Bangkok",
  compact: false,
  animations: true,
};

function AppearanceTab({ onSave }: { onSave: () => void }) {
  const { theme, setTheme } = useTheme();
  const [vals, setVals] = useState({ ...APPEAR_INIT, theme });
  const set = <K extends keyof typeof APPEAR_INIT>(
    k: K,
    v: (typeof APPEAR_INIT)[K],
  ) => setVals((p) => ({ ...p, [k]: v }));

  const handleSave = () => {
    setTheme(vals.theme as Theme);
    onSave();
  };

  return (
    <div>
      <Section
        title="Theme"
        description="Choose how the interface looks to you."
      >
        <RadioGroup
          name="theme"
          value={vals.theme}
          onChange={(v) => set("theme", v as Theme)}
          orientation="horizontal"
          options={[
            { value: "light", label: "Light" },
            { value: "dark", label: "Dark" },
            { value: "system", label: "System" },
          ]}
        />
      </Section>
      <Section
        title="Density"
        description="Control how much content is shown on screen at once."
      >
        <RadioGroup
          name="density"
          value={vals.density}
          onChange={(v) => set("density", v)}
          orientation="horizontal"
          options={[
            { value: "comfortable", label: "Comfortable" },
            { value: "compact", label: "Compact" },
          ]}
        />
      </Section>
      <Section title="Preferences">
        <div className="space-y-4">
          <Toggle
            checked={vals.compact}
            onChange={(v) => set("compact", v)}
            label="Compact sidebar"
            description="Show icons only in the navigation sidebar"
          />
          <Toggle
            checked={vals.animations}
            onChange={(v) => set("animations", v)}
            label="Interface animations"
            description="Transitions and micro-interactions throughout the UI"
          />
        </div>
      </Section>
      <Section
        title="Locale"
        description="Language and timezone for dates and content."
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <Select
            label="Language"
            value={vals.lang}
            onChange={(v) => set("lang", v)}
            options={[
              { label: "English (US)", value: "en" },
              { label: "Thai (ภาษาไทย)", value: "th" },
              { label: "Japanese (日本語)", value: "ja" },
              { label: "French (Français)", value: "fr" },
            ]}
          />
          <Select
            label="Timezone"
            value={vals.tz}
            onChange={(v) => set("tz", v)}
            options={[
              { label: "Asia/Bangkok (UTC+7)", value: "Asia/Bangkok" },
              { label: "UTC", value: "UTC" },
              { label: "America/New_York", value: "America/New_York" },
              { label: "Europe/London", value: "Europe/London" },
            ]}
          />
        </div>
      </Section>
      <div className="flex justify-end gap-2 pt-2">
        <Button variant="ghost" size="sm" onClick={() => setVals(APPEAR_INIT)}>
          Discard
        </Button>
        <Button size="sm" onClick={handleSave}>
          Save preferences
        </Button>
      </div>
    </div>
  );
}

// ─── API Keys Tab ────────────────────────────────────────────────
interface ApiKey {
  id: string;
  name: string;
  token: string;
  created: string;
  lastUsed: string;
}

const INITIAL_KEYS: ApiKey[] = [
  {
    id: "1",
    name: "Production",
    token: "sk-prod-••••••••••••8f2a",
    created: "Jan 12, 2026",
    lastUsed: "2 hours ago",
  },
  {
    id: "2",
    name: "Staging",
    token: "sk-stg-••••••••••••3c91",
    created: "Mar 5, 2026",
    lastUsed: "Yesterday",
  },
  {
    id: "3",
    name: "Local Dev",
    token: "sk-dev-••••••••••••7e44",
    created: "May 1, 2026",
    lastUsed: "Never",
  },
];

function ApiKeysTab({ onSave }: { onSave: (msg?: string) => void }) {
  const [keys, setKeys] = useState<ApiKey[]>(INITIAL_KEYS);
  const [showCreate, setShowCreate] = useState(false);
  const [newKeyName, setNewKeyName] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [revokeId, setRevokeId] = useState<string | null>(null);

  const handleCopy = (k: ApiKey) => {
    navigator.clipboard.writeText(k.token);
    setCopiedId(k.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handleCreate = () => {
    if (!newKeyName.trim()) return;
    setKeys((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        name: newKeyName.trim(),
        token: `sk-new-••••••••••••${Math.random().toString(36).slice(2, 6)}`,
        created: "Just now",
        lastUsed: "Never",
      },
    ]);
    setNewKeyName("");
    setShowCreate(false);
    onSave("API key created");
  };

  const handleRevoke = () => {
    setKeys((prev) => prev.filter((k) => k.id !== revokeId));
    setRevokeId(null);
    onSave("API key revoked");
  };

  const revokeTarget = keys.find((k) => k.id === revokeId);

  return (
    <div>
      <Section
        title="API keys"
        description="Keys authenticate requests to the API. Keep them secret — treat like passwords."
      >
        <div className="space-y-2">
          {keys.map((k) => (
            <div
              key={k.id}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg border border-neutral-200 bg-neutral-50"
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-neutral-900">{k.name}</p>
                <p className="text-xs font-mono text-neutral-400 mt-0.5 truncate">
                  {k.token}
                </p>
              </div>
              <div className="hidden sm:flex flex-col items-end gap-0.5 shrink-0 text-right">
                <span className="text-[11px] text-neutral-400">
                  Created {k.created}
                </span>
                <span className="text-[11px] text-neutral-400">
                  Last used: {k.lastUsed}
                </span>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => handleCopy(k)}
                  className="flex items-center gap-1 px-2 py-1.5 rounded-md text-xs text-neutral-500 hover:bg-neutral-200 transition-colors"
                >
                  {copiedId === k.id ? (
                    <>
                      <Check size={12} className="text-emerald-500" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy size={12} /> Copy
                    </>
                  )}
                </button>
                <button
                  onClick={() => setRevokeId(k.id)}
                  className="flex items-center gap-1 px-2 py-1.5 rounded-md text-xs text-red-500 hover:bg-red-50 transition-colors"
                >
                  <Trash2 size={12} /> Revoke
                </button>
              </div>
            </div>
          ))}
        </div>

        {showCreate ? (
          <div className="p-4 space-y-3 border rounded-lg border-neutral-200 bg-neutral-50">
            <Input
              label="Key name"
              value={newKeyName}
              onChange={(e) => setNewKeyName(e.target.value)}
              placeholder="e.g. Mobile App"
              onKeyDown={(e) => e.key === "Enter" && handleCreate()}
              autoFocus
            />
            <div className="flex gap-2">
              <Button
                size="sm"
                onClick={handleCreate}
                disabled={!newKeyName.trim()}
              >
                Create key
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setShowCreate(false);
                  setNewKeyName("");
                }}
              >
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowCreate(true)}
          >
            <Plus size={13} className="mr-1.5" /> New API key
          </Button>
        )}
      </Section>

      <Section
        title="Usage & limits"
        description="Current API consumption for this billing period."
      >
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            {
              label: "Requests this month",
              value: "24,891",
              sub: "of 100,000",
            },
            { label: "Rate limit", value: "500 / min", sub: "current plan" },
            {
              label: "Keys created",
              value: `${keys.length}`,
              sub: "of 10 max",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="p-3 border rounded-lg border-neutral-200 bg-neutral-50"
            >
              <p className="text-xs text-neutral-500">{stat.label}</p>
              <p className="text-lg font-semibold text-neutral-900 mt-0.5">
                {stat.value}
              </p>
              <p className="text-[11px] text-neutral-400">{stat.sub}</p>
            </div>
          ))}
        </div>
      </Section>

      <Modal
        open={!!revokeId}
        onClose={() => setRevokeId(null)}
        title="Revoke API key"
        size="sm"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="ghost" size="sm" onClick={() => setRevokeId(null)}>
              Cancel
            </Button>
            <Button variant="danger" size="sm" onClick={handleRevoke}>
              Revoke key
            </Button>
          </div>
        }
      >
        <p className="text-sm text-neutral-600">
          Revoking <strong>{revokeTarget?.name}</strong> will immediately
          invalidate this key. Any services using it will stop working.
        </p>
      </Modal>
    </div>
  );
}

// ─── Team Tab ────────────────────────────────────────────────────
interface Member {
  id: string;
  name: string;
  email: string;
  role: string;
  joined: string;
}

const INITIAL_MEMBERS: Member[] = [
  {
    id: "1",
    name: "Admin User",
    email: "admin@example.com",
    role: "admin",
    joined: "Jan 2025",
  },
  {
    id: "2",
    name: "Sara Chen",
    email: "sara@example.com",
    role: "member",
    joined: "Mar 2025",
  },
  {
    id: "3",
    name: "Tom Nakamura",
    email: "tom@example.com",
    role: "member",
    joined: "Apr 2025",
  },
  {
    id: "4",
    name: "Lena Park",
    email: "lena@example.com",
    role: "viewer",
    joined: "May 2025",
  },
];

const ROLE_BADGE: Record<string, "info" | "success" | "neutral"> = {
  admin: "info",
  member: "success",
  viewer: "neutral",
};

function TeamTab({ onSave }: { onSave: (msg?: string) => void }) {
  const [members, setMembers] = useState<Member[]>(INITIAL_MEMBERS);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState("member");
  const [removeId, setRemoveId] = useState<string | null>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const [editRole, setEditRole] = useState("member");

  const handleInvite = () => {
    if (!inviteEmail.trim()) return;
    setMembers((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        name: inviteEmail.split("@")[0],
        email: inviteEmail.trim(),
        role: inviteRole,
        joined: "Just now",
      },
    ]);
    setInviteEmail("");
    onSave("Invitation sent");
  };

  const handleRemove = () => {
    setMembers((prev) => prev.filter((m) => m.id !== removeId));
    setRemoveId(null);
    onSave("Member removed");
  };

  const handleEditRole = () => {
    setMembers((prev) =>
      prev.map((m) => (m.id === editId ? { ...m, role: editRole } : m)),
    );
    setEditId(null);
    onSave("Role updated");
  };

  const removeTarget = members.find((m) => m.id === removeId);
  const editTarget = members.find((m) => m.id === editId);

  return (
    <div>
      <Section
        title="Members"
        description={`${members.length} member${members.length !== 1 ? "s" : ""} in this workspace.`}
      >
        <div className="space-y-2">
          {members.map((m) => (
            <div
              key={m.id}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg border border-neutral-200"
            >
              <Avatar name={m.name} size="sm" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate text-neutral-900">
                  {m.name}
                </p>
                <p className="text-xs truncate text-neutral-400">{m.email}</p>
              </div>
              <span className="hidden md:block text-[11px] text-neutral-400 shrink-0">
                Joined {m.joined}
              </span>
              <button
                onClick={() => {
                  setEditId(m.id);
                  setEditRole(m.role);
                }}
                className="shrink-0"
              >
                <Badge
                  variant={ROLE_BADGE[m.role]}
                  className="capitalize transition-opacity cursor-pointer hover:opacity-80"
                >
                  {m.role}
                </Badge>
              </button>
              {m.role !== "admin" ? (
                <button
                  onClick={() => setRemoveId(m.id)}
                  className="p-1 transition-colors rounded shrink-0 text-neutral-300 hover:text-red-500 hover:bg-red-50"
                >
                  <Trash2 size={13} />
                </button>
              ) : (
                <div className="w-[21px] shrink-0" />
              )}
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Invite member"
        description="Send an invitation to join this workspace."
      >
        <div className="grid sm:grid-cols-[1fr_140px] gap-3">
          <Input
            label="Email address"
            type="email"
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            placeholder="colleague@company.com"
            onKeyDown={(e) => e.key === "Enter" && handleInvite()}
          />
          <Select
            label="Role"
            value={inviteRole}
            onChange={setInviteRole}
            options={[
              { label: "Admin", value: "admin" },
              { label: "Member", value: "member" },
              { label: "Viewer", value: "viewer" },
            ]}
          />
        </div>
        <Button size="sm" onClick={handleInvite} disabled={!inviteEmail.trim()}>
          <Mail size={13} className="mr-1.5" /> Send invitation
        </Button>
      </Section>

      {/* Remove modal */}
      <Modal
        open={!!removeId}
        onClose={() => setRemoveId(null)}
        title="Remove member"
        size="sm"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="ghost" size="sm" onClick={() => setRemoveId(null)}>
              Cancel
            </Button>
            <Button variant="danger" size="sm" onClick={handleRemove}>
              Remove
            </Button>
          </div>
        }
      >
        <p className="text-sm text-neutral-600">
          Remove <strong>{removeTarget?.name}</strong> from the workspace? They
          will lose access immediately.
        </p>
      </Modal>

      {/* Edit role modal */}
      <Modal
        open={!!editId}
        onClose={() => setEditId(null)}
        title="Change role"
        size="sm"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="ghost" size="sm" onClick={() => setEditId(null)}>
              Cancel
            </Button>
            <Button size="sm" onClick={handleEditRole}>
              Save role
            </Button>
          </div>
        }
      >
        <div className="space-y-3">
          <p className="text-sm text-neutral-600">
            Change role for <strong>{editTarget?.name}</strong>.
          </p>
          <RadioGroup
            name="edit-role"
            value={editRole}
            onChange={setEditRole}
            options={[
              {
                value: "admin",
                label: "Admin",
                description: "Full access to all settings and members",
              },
              {
                value: "member",
                label: "Member",
                description: "Can create and edit content",
              },
              {
                value: "viewer",
                label: "Viewer",
                description: "Read-only access",
              },
            ]}
          />
        </div>
      </Modal>
    </div>
  );
}

// ─── Billing Tab ─────────────────────────────────────────────────
const INVOICES = [
  { id: "INV-2026-05", date: "May 1, 2026", amount: "$49.00", status: "paid" },
  { id: "INV-2026-04", date: "Apr 1, 2026", amount: "$49.00", status: "paid" },
  { id: "INV-2026-03", date: "Mar 1, 2026", amount: "$49.00", status: "paid" },
  { id: "INV-2026-02", date: "Feb 1, 2026", amount: "$49.00", status: "paid" },
];

function formatCardNum(raw: string) {
  const digits = raw.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(.{4})/g, "$1 ").trimEnd();
}

function formatExpiry(raw: string) {
  const digits = raw.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)} / ${digits.slice(2)}`;
}

function formatCvc(raw: string) {
  return raw.replace(/\D/g, "").slice(0, 4);
}

function BillingTab({ onSave }: { onSave: (msg?: string) => void }) {
  const [showUpdateCard, setShowUpdateCard] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cardNum, setCardNum] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");
  const [cancelConfirm, setCancelConfirm] = useState(false);

  const cardComplete =
    cardNum.replace(/\s/g, "").length === 16 &&
    cardExpiry.replace(/\D/g, "").length === 4 &&
    cardCvc.length >= 3;

  const handleUpdateCard = () => {
    setShowUpdateCard(false);
    setCardNum("");
    setCardExpiry("");
    setCardCvc("");
    onSave("Payment method updated");
  };

  const handleCancel = () => {
    setShowCancelModal(false);
    setCancelConfirm(false);
    onSave("Subscription cancelled");
  };

  return (
    <div>
      <Section
        title="Current plan"
        description="Your subscription and included features."
      >
        <div className="p-4 space-y-4 border rounded-xl border-neutral-200 bg-neutral-50">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <p className="text-base font-semibold text-neutral-900">
                  Pro Plan
                </p>
                <Badge variant="success">Active</Badge>
              </div>
              <p className="text-sm text-neutral-500 mt-0.5">
                $49 / month · renews Jun 1, 2026
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onSave("Redirecting to upgrade page…")}
            >
              <ExternalLink size={12} className="mr-1.5" /> Upgrade
            </Button>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {[
              "Up to 10 team members",
              "100,000 API requests / mo",
              "Priority support",
              "Custom integrations",
              "Advanced analytics",
              "SSO / SAML",
            ].map((f) => (
              <div
                key={f}
                className="flex items-center gap-2 text-sm text-neutral-700"
              >
                <Check size={13} className="shrink-0 text-emerald-500" /> {f}
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section
        title="Payment method"
        description="Card used for recurring charges."
      >
        <div className="flex items-center justify-between p-3 border rounded-lg border-neutral-200">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-12 h-8 rounded bg-neutral-900">
              <CreditCard size={14} className="text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-neutral-900">
                Visa ending 4242
              </p>
              <p className="text-xs text-neutral-400">Expires 09 / 2028</p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowUpdateCard(true)}
          >
            Update
          </Button>
        </div>
      </Section>

      <Section
        title="Invoice history"
        description="Download past invoices for your records."
      >
        <div className="overflow-hidden border rounded-lg border-neutral-200">
          {INVOICES.map((inv, i) => (
            <div
              key={inv.id}
              className={`flex items-center justify-between px-3 py-3 ${i < INVOICES.length - 1 ? "border-b border-neutral-100" : ""}`}
            >
              <div className="flex items-center gap-3">
                <Badge variant="success" className="capitalize">
                  {inv.status}
                </Badge>
                <div>
                  <p className="text-sm font-medium text-neutral-900">
                    {inv.date}
                  </p>
                  <p className="text-xs text-neutral-400">{inv.id}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-neutral-900">
                  {inv.amount}
                </span>
                <button
                  onClick={() => onSave(`Downloading ${inv.id}`)}
                  className="flex items-center gap-1.5 text-xs text-neutral-500 hover:text-neutral-900 transition-colors"
                >
                  <Download size={12} /> PDF
                </button>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Cancel subscription"
        description="You can cancel anytime. Access continues until the billing period ends."
      >
        <div className="flex items-center justify-between p-3 border border-red-200 rounded-lg bg-red-50">
          <div>
            <p className="text-sm font-medium text-red-700">Cancel plan</p>
            <p className="text-xs text-red-500 mt-0.5">
              Your plan will end on Jun 1, 2026
            </p>
          </div>
          <Button
            variant="danger"
            size="sm"
            onClick={() => setShowCancelModal(true)}
          >
            Cancel plan
          </Button>
        </div>
      </Section>

      {/* Update payment modal */}
      <Modal
        open={showUpdateCard}
        onClose={() => setShowUpdateCard(false)}
        title="Update payment method"
        size="sm"
        footer={
          <div className="flex justify-end gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowUpdateCard(false)}
            >
              Cancel
            </Button>
            <Button
              size="sm"
              onClick={handleUpdateCard}
              disabled={!cardComplete}
            >
              Save card
            </Button>
          </div>
        }
      >
        <div className="space-y-3">
          <Input
            label="Card number"
            value={cardNum}
            onChange={(e) => setCardNum(formatCardNum(e.target.value))}
            placeholder="4242 4242 4242 4242"
            maxLength={19}
            inputMode="numeric"
          />
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Expiry"
              value={cardExpiry}
              onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
              placeholder="MM / YY"
              maxLength={7}
              inputMode="numeric"
            />
            <Input
              label="CVC"
              value={cardCvc}
              onChange={(e) => setCardCvc(formatCvc(e.target.value))}
              placeholder="123"
              maxLength={4}
              inputMode="numeric"
            />
          </div>
        </div>
      </Modal>

      {/* Cancel subscription modal */}
      <Modal
        open={showCancelModal}
        onClose={() => {
          setShowCancelModal(false);
          setCancelConfirm(false);
        }}
        title="Cancel subscription"
        size="sm"
        footer={
          <div className="flex justify-end gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setShowCancelModal(false);
                setCancelConfirm(false);
              }}
            >
              Keep plan
            </Button>
            <Button
              variant="danger"
              size="sm"
              disabled={!cancelConfirm}
              onClick={handleCancel}
            >
              Yes, cancel
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          <div className="flex items-start gap-3 p-3 border rounded-lg bg-amber-50 border-amber-200">
            <AlertTriangle
              size={16}
              className="shrink-0 mt-0.5 text-amber-500"
            />
            <p className="text-sm text-amber-800">
              You&apos;ll lose access to Pro features on{" "}
              <strong>Jun 1, 2026</strong>. This cannot be undone.
            </p>
          </div>
          <Checkbox
            checked={cancelConfirm}
            onChange={setCancelConfirm}
            label="I understand I will lose access to Pro features"
          />
        </div>
      </Modal>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────
const TABS = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "api-keys", label: "API Keys", icon: Key },
  { id: "team", label: "Team", icon: Users },
  { id: "billing", label: "Billing", icon: CreditCard },
];

export default function SettingsPage() {
  const { toasts, toast, dismiss } = useToast();
  const [activeTab, setActiveTab] = useState("profile");

  const handleSave = (msg = "Settings saved") => {
    toast({ title: msg, variant: "success" });
  };

  return (
    <div className="max-w-5xl p-6 mx-auto md:p-8">
      <Toaster toasts={toasts} onDismiss={dismiss} />

      <div className="mb-8">
        <h1 className="text-xl font-semibold tracking-tight text-neutral-900">
          Settings
        </h1>
        <p className="text-sm text-neutral-500 mt-0.5">
          Manage your account, notifications, and preferences.
        </p>
      </div>

      <div className="flex flex-col gap-6 sm:flex-row">
        {/* Side nav */}
        <aside className="sm:w-44 shrink-0">
          <nav className="flex flex-row gap-1 pb-2 overflow-x-auto sm:flex-col sm:overflow-visible sm:pb-0">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors ${
                    activeTab === tab.id
                      ? "bg-neutral-900 text-white"
                      : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
                  }`}
                >
                  <Icon size={14} className="shrink-0" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <Card>
            <CardContent className="p-6">
              {activeTab === "profile" && <ProfileTab onSave={handleSave} />}
              {activeTab === "notifications" && (
                <NotificationsTab onSave={handleSave} />
              )}
              {activeTab === "security" && <SecurityTab onSave={handleSave} />}
              {activeTab === "appearance" && (
                <AppearanceTab onSave={handleSave} />
              )}
              {activeTab === "api-keys" && <ApiKeysTab onSave={handleSave} />}
              {activeTab === "team" && <TeamTab onSave={handleSave} />}
              {activeTab === "billing" && <BillingTab onSave={handleSave} />}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
