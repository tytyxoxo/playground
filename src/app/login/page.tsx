"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui";
import { Button } from "@/components/ui";
import { Checkbox } from "@/components/ui";
import { Alert } from "@/components/ui";
import { Mail, Lock, Eye, EyeOff, Layers } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw]     = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    await new Promise((res) => setTimeout(res, 1200));
    if (email === "admin@example.com" && password === "password") {
      document.cookie = "auth-token=simulated-token; path=/; max-age=86400";
      window.location.href = "/dashboard";
    } else {
      setError("Invalid email or password.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* ── Left panel ──────────────────────────────── */}
      <div className="hidden lg:flex lg:w-1/2 bg-neutral-900 flex-col justify-between p-12 relative overflow-hidden">
        {/* Grid texture */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* Logo */}
        <div className="relative flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10">
            <Layers size={18} className="text-white" />
          </div>
          <span className="text-white font-semibold text-base tracking-tight">
            DesignComponent
          </span>
        </div>

        {/* Center copy */}
        <div className="relative space-y-6">
          <div className="space-y-3">
            <h2 className="text-4xl font-semibold text-white leading-tight tracking-tight">
              Build interfaces
              <br />
              that feel right.
            </h2>
            <p className="text-neutral-400 text-base leading-relaxed max-w-sm">
              A production-ready component library designed for consistency,
              accessibility, and speed.
            </p>
          </div>

          {/* Feature list */}
          <ul className="space-y-2.5">
            {[
              "24 fully accessible components",
              "Tailwind CSS v4 — zero runtime CSS-in-JS",
              "TypeScript strict mode — no any",
            ].map((text) => (
              <li key={text} className="flex items-center gap-2.5 text-sm text-neutral-300">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/10 shrink-0">
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path d="M1 4l2.5 2.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>

        {/* Footer */}
        <p className="relative text-xs text-neutral-600">
          © {new Date().getFullYear()} DesignComponent by tytyxoxo. All rights reserved.
        </p>
      </div>

      {/* ── Right panel ─────────────────────────────── */}
      <div className="flex flex-1 items-center justify-center bg-white px-6 py-12">
        <div className="w-full max-w-sm">

          {/* Mobile logo */}
          <div className="flex items-center gap-2.5 mb-8 lg:hidden">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-900">
              <Layers size={15} className="text-white" />
            </div>
            <span className="font-semibold text-neutral-900 tracking-tight">DesignComponent</span>
          </div>

          {/* Heading */}
          <div className="mb-8">
            <h1 className="text-2xl font-semibold tracking-tight text-neutral-900">
              Welcome back
            </h1>
            <p className="text-sm text-neutral-500 mt-1.5">
              Sign in to continue to your account
            </p>
          </div>

          {/* Demo credentials hint */}
          <div className="mb-6 flex items-center gap-2 px-3 py-2.5 rounded-lg bg-neutral-50 border border-neutral-200">
            <span className="text-xs text-neutral-500 leading-relaxed">
              Demo credentials —{" "}
              <button
                type="button"
                className="font-medium text-neutral-900 hover:underline"
                onClick={() => { setEmail("admin@example.com"); setPassword("password"); }}
              >
                Fill automatically
              </button>
            </span>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-5">
              <Alert variant="danger" title={error} onClose={() => setError("")} />
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email address"
              type="email"
              placeholder="admin@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              leftIcon={<Mail size={14} />}
              required
            />

            <Input
              label="Password"
              type={showPw ? "text" : "password"}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              leftIcon={<Lock size={14} />}
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowPw((p) => !p)}
                  className="text-neutral-400 hover:text-neutral-700 transition-colors"
                  aria-label={showPw ? "Hide password" : "Show password"}
                >
                  {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              }
              required
            />

            <div className="flex items-center justify-between pt-1">
              <Checkbox
                checked={remember}
                onChange={setRemember}
                label="Remember me"
              />
              <a
                href="#"
                className="text-sm font-medium text-neutral-900 hover:underline"
              >
                Forgot password?
              </a>
            </div>

            <Button
              type="submit"
              className="w-full"
              size="md"
              loading={loading}
            >
              {loading ? "Signing in…" : "Sign in"}
            </Button>
          </form>

          <p className="text-center text-sm text-neutral-500 mt-8">
            Don&apos;t have an account?{" "}
            <a href="#" className="font-medium text-neutral-900 hover:underline">
              Sign up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
