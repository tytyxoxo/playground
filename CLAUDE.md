@AGENTS.md

# DesignComponent — Project Notes

## Stack
- Next.js 16 · React 19 · TypeScript · Tailwind CSS v4
- `clsx` + `tailwind-merge` via `@/lib/utils` (`cn()`)
- Lucide React for icons

## Project Purpose
A design system playground. Every UI component lives in `src/components/ui/` and is demonstrated in `src/app/dashboard/playground/page.tsx`.

---

## Component Library

### Location
```
src/components/ui/
  Alert · Avatar · Badge · Breadcrumb · Button · Card · Checkbox
  DropdownMenu · EmptyState · Input · Modal · Pagination · Progress
  Radio · Select · Skeleton · Spinner · Table · Tabs · Textarea
  Toast · Toggle · Tooltip
  index.ts   ← barrel export, always keep in sync
```

### Import pattern
```tsx
import { Button, Badge, Avatar } from "@/components/ui";
```

---

## ⚠️ Rule: Adding a New Route

> **Every new page/route MUST be registered in all three places below.**  
> Do not create a new file under `src/app/` without completing this checklist.

### 1 · Breadcrumb label — `src/components/layout/Header.tsx`
Add the path → display-name mapping to `routeLabels`.

### 2 · Command Palette — `src/components/layout/CommandPalette.tsx`
Add an entry to the `commands` array:
```ts
{ id: "unique-id", label: "Page Name", group: "Templates", href: "/dashboard/templates/page-name", icon: SomeLucideIcon }
```
- **Group** options: `"Main"` · `"Settings"` · `"Templates"` · `"Components"`
- `icon` must be a named export from `lucide-react` (add the import if missing)

### 3 · Sidebar — `src/components/layout/Sidebar.tsx`
Add a child entry inside the matching group in `navGroups`:
```ts
{ name: "Page Name", href: "/dashboard/templates/page-name", icon: SomeLucideIcon }
```
- Add the matching Lucide icon import at the top of the file if it is not already imported.

---

## Adding a New Component — Checklist

1. **Create** `src/components/ui/ComponentName.tsx`
2. **Export** from `src/components/ui/index.ts`
3. **Add to Sidebar** — `src/components/layout/Sidebar.tsx` → `navGroups[Developer][Playground].children` (keep alphabetical)
   - Add the matching Lucide icon import
4. **Add to playground** — `src/app/dashboard/playground/page.tsx`:
   - Add to `SectionId` union type
   - Add to `toc` array (alphabetical, with accurate `count`)
   - Add a `<Section>` block in the DOM (keep alphabetical order matching toc)
5. **`count` values** in `toc` should describe component features, not demo count:
   - Use `"N variants"` / `"N sizes"` / `"N states"` when referring to component API
   - Use `"N demos"` when multiple usage patterns are shown

---

## Key Patterns

### Portal components (Tooltip, DropdownMenu, Modal, Toast)
Use `createPortal(..., document.body)` — always render backdrops as `<div className="fixed inset-0 z-40" onClick={close} />` before the panel (`z-50`).

### Tooltip / DropdownMenu trigger — NO `React.cloneElement`
TypeScript strict mode rejects `ref` in `cloneElement`'s second arg.  
**Always wrap trigger/children in a `<span className="inline-flex" ref={wrapRef}>`** instead:
```tsx
<span ref={wrapRef} className="inline-flex" onMouseEnter={show} onMouseLeave={hide}>
  {children}
</span>
```

### Toggle thumb centering
Each size needs its own `top` offset (track height − thumb height) / 2:
- `sm`: track `h-4` (16px), thumb `h-3` (12px) → `top-0.5` (2px)
- `md`: track `h-5` (20px), thumb `h-3.5` (14px) → `top-[3px]` (3px)

### Code blocks — full height, no clipping
Put `overflow-x-auto` on the `<pre>` tag itself, **not** on a wrapper div. The wrapper div must have no fixed height so it expands naturally:
```tsx
<div className="...bg-neutral-950">
  <pre className="px-4 pb-4 overflow-x-auto leading-relaxed whitespace-pre">{code}</pre>
</div>
```

### TOC scroll detection — `remainingScroll` fallback
Sections near the bottom of the page can never scroll past the `offset` threshold. Detect this and force-activate them:
```tsx
const remainingScroll =
  document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
if (top < window.innerHeight && top - offset > remainingScroll) current = id;
```

### Color swatches
Use inline `style={{ backgroundColor: hex }}` — Tailwind cannot handle dynamically interpolated color values.

### Demo/Section layout
All `<Demo>` grids use `space-y-4` (single column). Do **not** use `grid sm:grid-cols-2` inside sections that contain code blocks — the narrow column squeezes the code view.

---

## Sidebar scroll
The nav element must be `overflow-y-auto` (not `overflow-y-hidden`).

---

## Dev server
```bash
npm run dev   # http://localhost:3000
```
Playground: `http://localhost:3000/dashboard/playground`
