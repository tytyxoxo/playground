import React from "react";
import Link from "next/link";
import { Button, Badge, Card, CardContent } from "@/components/ui";
import {
  ArrowRight, Check, Zap, Shield, BarChart2,
  Globe, Layers, Users, Star,
} from "lucide-react";

// ─── Static data ─────────────────────────────────────────────────
const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Optimised for performance at every layer. Pages load in under 200ms with zero layout shift.",
  },
  {
    icon: Shield,
    title: "Secure by Default",
    description: "End-to-end encryption, SOC 2 Type II certified, and fine-grained access controls out of the box.",
  },
  {
    icon: BarChart2,
    title: "Real-time Analytics",
    description: "Track usage, performance, and growth with live dashboards and configurable alerts.",
  },
  {
    icon: Globe,
    title: "Global Infrastructure",
    description: "Deployed across 30+ regions. Automatic failover ensures 99.99% uptime globally.",
  },
  {
    icon: Layers,
    title: "Composable API",
    description: "REST and GraphQL endpoints with webhooks, SDK libraries for 12 languages, and OpenAPI docs.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Invite unlimited teammates, set granular roles, and review changes with audit logs.",
  },
];

const stats = [
  { value: "50k+",   label: "Developers"   },
  { value: "99.99%", label: "Uptime SLA"   },
  { value: "30+",    label: "Regions"      },
  { value: "<200ms", label: "Avg. latency" },
];

const testimonials = [
  {
    quote: "Switched our entire platform in a weekend. The DX is unlike anything I've used before.",
    author: "Sarah Chen",
    role: "CTO, Liftoff",
  },
  {
    quote: "The composable API saved us months of back-end work. Highly recommend to any growing team.",
    author: "Marcus Lee",
    role: "Lead Engineer, Orbit",
  },
  {
    quote: "Real-time analytics gave us insights we never had. Our retention improved 38% in Q1.",
    author: "Priya Nair",
    role: "Head of Product, Stackr",
  },
];

const plans = [
  {
    name: "Starter",
    price: "$0",
    period: "forever",
    description: "For side projects and experiments.",
    features: ["3 projects", "100k requests/mo", "Community support", "1 team member"],
    cta: "Start free",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$49",
    period: "per month",
    description: "For production apps that need reliability.",
    features: ["Unlimited projects", "10M requests/mo", "Priority support", "10 team members", "Custom domains", "Advanced analytics"],
    cta: "Start 14-day trial",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "contact us",
    description: "For large teams with custom requirements.",
    features: ["Unlimited everything", "SLA guarantee", "Dedicated support", "SSO & SAML", "Custom contracts", "On-prem option"],
    cta: "Contact sales",
    highlight: false,
  },
];

// ─── Page ────────────────────────────────────────────────────────
export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">

      {/* ── Nav ──────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 border-b border-neutral-100 bg-white/90 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-lg bg-neutral-900 flex items-center justify-center">
              <Layers size={14} className="text-white" />
            </div>
            <span className="font-semibold text-neutral-900 text-sm tracking-tight">Acme</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            {["Product", "Pricing", "Docs", "Blog"].map((item) => (
              <a key={item} href="#" className="text-sm text-neutral-500 hover:text-neutral-900 transition-colors">
                {item}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">Sign in</Button>
            <Button size="sm">Get started</Button>
          </div>
        </div>
      </header>

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16 text-center">
        <Badge variant="info" className="mb-5 inline-flex">
          New — v3.0 with composable API is live
        </Badge>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 leading-[1.1] mb-5">
          Build faster.
          <br />
          <span className="text-neutral-400">Ship with confidence.</span>
        </h1>
        <p className="text-lg text-neutral-500 max-w-xl mx-auto leading-relaxed mb-8">
          Acme gives your team the infrastructure to build, deploy, and scale
          products — without worrying about ops.
        </p>
        <div className="flex items-center justify-center gap-3 flex-wrap">
          <Button size="lg" className="flex items-center gap-2">
            Start for free <ArrowRight size={15} />
          </Button>
          <Button variant="outline" size="lg">
            View documentation
          </Button>
        </div>
        <p className="text-xs text-neutral-400 mt-4">No credit card required · Free tier, forever</p>
      </section>

      {/* ── Stats strip ──────────────────────────────────────────── */}
      <section className="border-y border-neutral-100 bg-neutral-50">
        <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-2xl font-bold text-neutral-900">{s.value}</p>
              <p className="text-sm text-neutral-500 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features ─────────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400 mb-2">Features</p>
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900">Everything you need to ship</h2>
          <p className="text-neutral-500 mt-3 max-w-md mx-auto text-sm leading-relaxed">
            One platform to build, scale, and monitor your entire product. No duct-tape integrations.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <Card key={f.title} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-5">
                  <div className="h-9 w-9 rounded-lg bg-neutral-100 flex items-center justify-center mb-4">
                    <Icon size={16} className="text-neutral-700" />
                  </div>
                  <h3 className="text-sm font-semibold text-neutral-900 mb-1.5">{f.title}</h3>
                  <p className="text-sm text-neutral-500 leading-relaxed">{f.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────────────── */}
      <section className="bg-neutral-50 border-y border-neutral-100 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-neutral-400 mb-10">
            Trusted by engineering teams worldwide
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.author} className="bg-white rounded-xl border border-neutral-200 p-6">
                <div className="flex gap-0.5 mb-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} size={13} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-neutral-700 leading-relaxed mb-4">&ldquo;{t.quote}&rdquo;</p>
                <div>
                  <p className="text-sm font-semibold text-neutral-900">{t.author}</p>
                  <p className="text-xs text-neutral-400 mt-0.5">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing ──────────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400 mb-2">Pricing</p>
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900">Simple, transparent pricing</h2>
          <p className="text-neutral-500 mt-3 text-sm">Start free. Scale as you grow. No hidden fees.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-xl border p-6 flex flex-col ${
                plan.highlight
                  ? "border-neutral-900 bg-neutral-900 text-white shadow-lg"
                  : "border-neutral-200 bg-white"
              }`}
            >
              {plan.highlight && (
                <div className="mb-3">
                  <Badge variant="info">Most popular</Badge>
                </div>
              )}
              <h3 className={`text-sm font-semibold mb-1 ${plan.highlight ? "text-white" : "text-neutral-900"}`}>
                {plan.name}
              </h3>
              <div className="flex items-baseline gap-1 mb-1">
                <span className={`text-3xl font-bold ${plan.highlight ? "text-white" : "text-neutral-900"}`}>
                  {plan.price}
                </span>
                <span className={`text-xs ${plan.highlight ? "text-neutral-400" : "text-neutral-400"}`}>
                  / {plan.period}
                </span>
              </div>
              <p className={`text-xs mb-6 leading-relaxed ${plan.highlight ? "text-neutral-400" : "text-neutral-500"}`}>
                {plan.description}
              </p>

              <ul className="space-y-2.5 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <Check
                      size={13}
                      className={`shrink-0 ${plan.highlight ? "text-emerald-400" : "text-emerald-500"}`}
                    />
                    <span className={`text-sm ${plan.highlight ? "text-neutral-300" : "text-neutral-600"}`}>{f}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.highlight ? "secondary" : "outline"}
                className="w-full"
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section className="bg-neutral-900 py-16">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white tracking-tight mb-3">
            Ready to ship faster?
          </h2>
          <p className="text-neutral-400 text-sm mb-8 leading-relaxed">
            Join 50,000+ developers building with Acme. Set up in minutes, not days.
          </p>
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <Button variant="secondary" size="lg" className="flex items-center gap-2">
              Get started free <ArrowRight size={15} />
            </Button>
            <Button variant="ghost" size="lg" className="text-neutral-300 hover:text-white hover:bg-white/10">
              Talk to sales
            </Button>
          </div>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────── */}
      <footer className="border-t border-neutral-100 bg-white">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-md bg-neutral-900 flex items-center justify-center">
              <Layers size={11} className="text-white" />
            </div>
            <span className="text-sm font-semibold text-neutral-900">Acme</span>
          </div>
          <div className="flex gap-5">
            {["Privacy", "Terms", "Status", "Docs"].map((item) => (
              <a key={item} href="#" className="text-xs text-neutral-400 hover:text-neutral-700 transition-colors">
                {item}
              </a>
            ))}
          </div>
          <p className="text-xs text-neutral-400">© {new Date().getFullYear()} Acme, Inc.</p>
        </div>
      </footer>
    </div>
  );
}
