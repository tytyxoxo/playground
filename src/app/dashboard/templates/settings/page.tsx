"use client";

import React, { useState } from "react";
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
  CardHeader,
  CardContent,
  CardFooter,
  Badge,
} from "@/components/ui";
import { useToast, Toaster } from "@/components/ui";
import { Camera, Shield, Bell, Palette, User } from "lucide-react";

// ─── Section wrapper ──────────────────────────────────────────────
function Section({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <div className="grid md:grid-cols-[240px_1fr] gap-6 py-8 border-b border-neutral-200 last:border-none last:pb-0">
      <div>
        <h3 className="text-sm font-semibold text-neutral-900">{title}</h3>
        {description && <p className="text-xs text-neutral-500 mt-1 leading-relaxed">{description}</p>}
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

// ─── Profile Tab ─────────────────────────────────────────────────
function ProfileTab({ onSave }: { onSave: () => void }) {
  const [name, setName]   = useState("Admin User");
  const [email, setEmail] = useState("admin@example.com");
  const [bio, setBio]     = useState("Product designer & developer building tools that make teams more productive.");
  const [role, setRole]   = useState("admin@example.com");

  return (
    <div>
      <Section title="Personal info" description="Your name and profile picture appear in the interface and emails.">
        {/* Avatar */}
        <div className="flex items-center gap-4">
          <div className="relative shrink-0">
            <Avatar name={name} size="lg" />
            <button className="absolute -bottom-1 -right-1 h-6 w-6 rounded-full bg-neutral-900 text-white flex items-center justify-center hover:bg-neutral-700 transition-colors">
              <Camera size={11} />
            </button>
          </div>
          <div>
            <p className="text-sm font-medium text-neutral-900">{name}</p>
            <p className="text-xs text-neutral-500">{email}</p>
            <button className="text-xs text-neutral-500 hover:text-neutral-900 underline mt-1 transition-colors">
              Remove photo
            </button>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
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

      <Section title="Role & permissions" description="Your access level within this workspace.">
        <div className="flex items-center justify-between p-3 rounded-lg border border-neutral-200 bg-neutral-50">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-md bg-neutral-900 text-white flex items-center justify-center">
              <Shield size={14} />
            </div>
            <div>
              <p className="text-sm font-medium text-neutral-900">Administrator</p>
              <p className="text-xs text-neutral-500">Full access to all settings and members</p>
            </div>
          </div>
          <Badge variant="info" className="whitespace-nowrap shrink-0">Current role</Badge>
        </div>
      </Section>

      <div className="flex justify-end gap-2 pt-2">
        <Button variant="ghost" size="sm">Discard</Button>
        <Button size="sm" onClick={onSave}>Save changes</Button>
      </div>
    </div>
  );
}

// ─── Notifications Tab ───────────────────────────────────────────
function NotificationsTab({ onSave }: { onSave: () => void }) {
  const [email, setEmail] = useState(true);
  const [pushNotif, setPushNotif] = useState(true);
  const [weekly, setWeekly] = useState(false);
  const [mentions, setMentions] = useState(true);
  const [updates, setUpdates] = useState(true);
  const [security, setSecurity] = useState(true);
  const [marketing, setMarketing] = useState(false);

  return (
    <div>
      <Section title="Delivery channels" description="Choose how you want to receive notifications.">
        <div className="space-y-4">
          <Toggle
            checked={email}
            onChange={setEmail}
            label="Email notifications"
            description="Receive updates and alerts via email"
          />
          <Toggle
            checked={pushNotif}
            onChange={setPushNotif}
            label="Push notifications"
            description="Browser push notifications when you're online"
          />
          <Toggle
            checked={weekly}
            onChange={setWeekly}
            label="Weekly digest"
            description="A summary of activity every Monday morning"
          />
        </div>
      </Section>

      <Section title="Activity alerts" description="Pick which events trigger a notification.">
        <div className="space-y-3">
          <Checkbox
            checked={mentions}
            onChange={setMentions}
            label="Mentions & replies"
            description="When someone mentions you in a comment"
          />
          <Checkbox
            checked={updates}
            onChange={setUpdates}
            label="Task updates"
            description="When tasks assigned to you are changed"
          />
          <Checkbox
            checked={security}
            onChange={setSecurity}
            label="Security alerts"
            description="New sign-ins and password changes"
          />
          <Checkbox
            checked={marketing}
            onChange={setMarketing}
            label="Product news & tips"
            description="Announcements about new features"
          />
        </div>
      </Section>

      <div className="flex justify-end gap-2 pt-2">
        <Button variant="ghost" size="sm">Discard</Button>
        <Button size="sm" onClick={onSave}>Save preferences</Button>
      </div>
    </div>
  );
}

// ─── Security Tab ────────────────────────────────────────────────
function SecurityTab({ onSave }: { onSave: () => void }) {
  const [current, setCurrent]   = useState("");
  const [newPass, setNewPass]   = useState("");
  const [confirm, setConfirm]   = useState("");
  const [twoFa, setTwoFa]       = useState("app");
  const [sessions, setSessions] = useState(true);

  const mismatch = newPass.length > 0 && confirm.length > 0 && newPass !== confirm;

  return (
    <div>
      <Alert
        variant="info"
        title="Last sign-in: today at 9:41 AM"
        description="From Chrome on macOS · 192.168.1.1"
        className="mb-6"
      />

      <Section title="Change password" description="Use a strong, unique password at least 8 characters long.">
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
        />
        <Input
          label="Confirm new password"
          type="password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          error={mismatch ? "Passwords don't match" : undefined}
        />
      </Section>

      <Section title="Two-factor authentication" description="Add an extra layer of protection to your account.">
        <RadioGroup
          name="2fa-method"
          value={twoFa}
          onChange={setTwoFa}
          options={[
            { value: "app",  label: "Authenticator app",   description: "Use Google Authenticator or Authy"     },
            { value: "sms",  label: "SMS text message",     description: "Receive a code on your mobile number"  },
            { value: "none", label: "Disabled",             description: "Not recommended — removes 2FA entirely" },
          ]}
        />
      </Section>

      <Section title="Active sessions" description="Automatically sign out on devices you haven't used recently.">
        <Toggle
          checked={sessions}
          onChange={setSessions}
          label="Auto sign-out inactive sessions"
          description="Sessions idle for more than 30 days will be revoked"
        />
        <button className="text-sm text-red-500 hover:text-red-700 font-medium transition-colors">
          Sign out all other sessions
        </button>
      </Section>

      <div className="flex justify-end gap-2 pt-2">
        <Button variant="ghost" size="sm">Discard</Button>
        <Button size="sm" onClick={onSave}>Save security settings</Button>
      </div>
    </div>
  );
}

// ─── Appearance Tab ──────────────────────────────────────────────
function AppearanceTab({ onSave }: { onSave: () => void }) {
  const [theme, setTheme]    = useState("light");
  const [density, setDensity] = useState("comfortable");
  const [lang, setLang]      = useState("en");
  const [tz, setTz]          = useState("Asia/Bangkok");
  const [compact, setCompact] = useState(false);
  const [animations, setAnimations] = useState(true);

  return (
    <div>
      <Section title="Theme" description="Choose how the interface looks to you.">
        <RadioGroup
          name="theme"
          value={theme}
          onChange={setTheme}
          orientation="horizontal"
          options={[
            { value: "light",  label: "Light"  },
            { value: "dark",   label: "Dark"   },
            { value: "system", label: "System" },
          ]}
        />
      </Section>

      <Section title="Density" description="Control how much content is shown on screen at once.">
        <RadioGroup
          name="density"
          value={density}
          onChange={setDensity}
          orientation="horizontal"
          options={[
            { value: "comfortable", label: "Comfortable" },
            { value: "compact",     label: "Compact"     },
          ]}
        />
      </Section>

      <Section title="Preferences">
        <div className="space-y-4">
          <Toggle
            checked={compact}
            onChange={setCompact}
            label="Compact sidebar"
            description="Show icons only in the navigation sidebar"
          />
          <Toggle
            checked={animations}
            onChange={setAnimations}
            label="Interface animations"
            description="Transitions and micro-interactions throughout the UI"
          />
        </div>
      </Section>

      <Section title="Locale" description="Language and timezone for dates and content.">
        <div className="grid sm:grid-cols-2 gap-3">
          <Select
            label="Language"
            value={lang}
            onChange={setLang}
            options={[
              { label: "English (US)",          value: "en"    },
              { label: "Thai (ภาษาไทย)",        value: "th"    },
              { label: "Japanese (日本語)",      value: "ja"    },
              { label: "French (Français)",      value: "fr"    },
            ]}
          />
          <Select
            label="Timezone"
            value={tz}
            onChange={setTz}
            options={[
              { label: "Asia/Bangkok (UTC+7)",  value: "Asia/Bangkok"    },
              { label: "UTC",                   value: "UTC"             },
              { label: "America/New_York",       value: "America/New_York" },
              { label: "Europe/London",          value: "Europe/London"   },
            ]}
          />
        </div>
      </Section>

      <div className="flex justify-end gap-2 pt-2">
        <Button variant="ghost" size="sm">Discard</Button>
        <Button size="sm" onClick={onSave}>Save preferences</Button>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────
const TABS = [
  { id: "profile",       label: "Profile",       icon: User    },
  { id: "notifications", label: "Notifications", icon: Bell    },
  { id: "security",      label: "Security",      icon: Shield  },
  { id: "appearance",    label: "Appearance",    icon: Palette },
];

export default function SettingsPage() {
  const { toasts, toast, dismiss } = useToast();
  const [activeTab, setActiveTab] = useState("profile");

  const handleSave = () => {
    toast({ title: "Settings saved", variant: "success" });
  };

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto">
      <Toaster toasts={toasts} onDismiss={dismiss} />
      <div className="mb-8">
        <h1 className="text-xl font-semibold tracking-tight text-neutral-900">Settings</h1>
        <p className="text-sm text-neutral-500 mt-0.5">Manage your account, notifications, and preferences.</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-6">
        {/* Side nav */}
        <aside className="sm:w-48 shrink-0">
          <nav className="flex flex-row sm:flex-col gap-1 overflow-x-auto sm:overflow-visible pb-2 sm:pb-0">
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
              {activeTab === "profile"       && <ProfileTab       onSave={handleSave} />}
              {activeTab === "notifications" && <NotificationsTab onSave={handleSave} />}
              {activeTab === "security"      && <SecurityTab      onSave={handleSave} />}
              {activeTab === "appearance"    && <AppearanceTab    onSave={handleSave} />}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
