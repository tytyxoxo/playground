import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { LayoutDashboard, FlaskConical, ArrowRight } from "lucide-react";

const features = [
  { label: "Button", desc: "5 variants · 3 sizes · loading state" },
  { label: "Input", desc: "Icon slots · error · hint text" },
  { label: "Card", desc: "Header · Content · Footer" },
  { label: "Badge", desc: "5 semantic variants" },
  { label: "Avatar", desc: "Color-coded initials" },
  { label: "Table", desc: "Typed columns · empty state" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white flex flex-col">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-neutral-100">
        <span className="text-sm font-semibold tracking-tight text-neutral-900">
          DesignComponent
        </span>
        <Badge variant="info">Next.js 16 · Tailwind v4</Badge>
      </nav>

      {/* Hero */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 text-xs font-medium text-neutral-600 mb-6">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Modern · Minimal · Modular
        </div>

        <h1 className="text-5xl sm:text-7xl font-bold tracking-tight text-neutral-900 leading-tight max-w-3xl">
          Design<span className="text-neutral-400">Component</span>
        </h1>
        <p className="text-lg text-neutral-500 max-w-xl mx-auto mt-5 leading-relaxed">
          A modern Next.js admin template with a reusable component library,
          authentication, and fully-built dashboard pages.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
          <Link href="/login">
            <Button size="lg" className="flex items-center gap-2">
              <LayoutDashboard size={16} />
              Go to Dashboard
              <ArrowRight size={15} />
            </Button>
          </Link>
          <Link href="/dashboard/playground">
            <Button
              size="lg"
              variant="outline"
              className="flex items-center gap-2"
            >
              <FlaskConical size={16} />
              Component Playground
            </Button>
          </Link>
        </div>

        {/* Component Grid */}
        <div className="mt-20 w-full max-w-2xl">
          <p className="text-xs font-medium text-neutral-400 uppercase tracking-widest mb-6">
            Included Components
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {features.map((f) => (
              <div
                key={f.label}
                className="p-4 rounded-xl border border-neutral-200 text-left hover:border-neutral-300 hover:shadow-sm transition-all"
              >
                <p className="text-sm font-semibold text-neutral-900">
                  {f.label}
                </p>
                <p className="text-xs text-neutral-400 mt-0.5">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-neutral-100 px-6 py-4 text-center">
        <p className="text-xs text-neutral-400">
          Built with Next.js · Tailwind CSS v4 · TypeScript · lucide-react
        </p>
      </footer>
    </main>
  );
}
