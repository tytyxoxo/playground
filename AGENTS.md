# Frontend Coding Guidelines

## Project Vision: Modern & Minimal Design
This project embodies a **modern and minimal design** aesthetic. All interfaces should be clean, spacious, and uncluttered, focusing on high-quality typography, generous whitespace, and essential elements.

## Core Styling Rule: Tailwind CSS EXCLUSIVELY
- **Use ONLY Tailwind CSS** for all styling in this project. Do not use plain CSS, SCSS, or CSS Modules unless absolutely required for global resets.
- Construct responsive designs using a mobile-first approach with Tailwind's breakpoint prefixes (`sm:`, `md:`, `lg:`, `xl:`).
- Utilize Tailwind's built-in transition and animation utilities to create fluid, engaging micro-interactions for buttons, links, and state changes.
- For complex, dynamic class names, consider using `clsx` and `tailwind-merge` to keep component code clean and avoid style conflicts.

## Essential Frontend Skills & Practices

### 1. Modern Component Architecture
- **ALWAYS Extract Components**: You must proactively separate and extract UI elements into their own dedicated components every single time. Do not build massive, monolithic files.
- Build highly reusable, modular components focusing on the Single Responsibility Principle.
- Favor Next.js Server Components by default to minimize client bundle size. Use `"use client"` only when hooks (`useState`, `useEffect`) or browser APIs are required.
- Write semantic HTML (`<header>`, `<main>`, `<article>`, `<section>`) instead of generic `<div>` wrappers.

### 2. High-End Aesthetics
- Prioritize a premium look and feel. Avoid generic colors and "bare-bones" layouts.
- Use modern UI patterns like subtle glassmorphism, depth through nuanced shadows, and curated color palettes.
- Ensure all interactive elements have visible and smooth `:hover`, `:focus`, and `:active` states.

### 3. Performance & Optimization
- Always use the Next.js `<Image />` component for automatic image optimization.
- Avoid unnecessary re-renders by keeping state as local as possible.

### 4. Accessibility (a11y)
- Ensure all interfaces are keyboard navigable.
- Add descriptive `aria-labels` to icon-only buttons and interactive elements without visible text.
- Maintain adequate color contrast ratios for readability.

<!-- BEGIN:nextjs-agent-rules -->
## Next.js Agent Rules
This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->
