# AI Agent Guidelines for Portfolio Project

## Project Overview
React + TypeScript portfolio website with macOS-style desktop interface. Built with Vite, TailwindCSS, and shadcn/ui components.

## Commands

### Development
```bash
npm run dev          # Start dev server (http://localhost:8080)
npm run build        # Production build (outputs to dist/)
npm run build:dev    # Development build
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

**Note**: No test suite exists yet. Consider adding Vitest for unit tests.

### Dependency Management
```bash
npm install          # Install dependencies
npm audit fix        # Fix security vulnerabilities (REQUIRED - React Router CVE exists)
```

## Code Style & Conventions

### Import Order & Aliases
```typescript
// 1. React/framework imports
import { useState, useEffect } from "react"
import { motion } from "framer-motion"

// 2. Third-party libraries
import { Button } from "@/components/ui/button"

// 3. Local components/utils (use @/ path alias)
import { cn } from "@/lib/utils"
import type { WindowProps } from "@/types"
```

- **Always use `@/*` path alias** instead of relative paths (configured in tsconfig.json)
- Group imports by category (framework, third-party, local)
- Type imports use `import type` when possible

### Component Structure
```typescript
// Named exports (NOT default exports)
export interface ComponentProps {
  title: string
  onClose?: () => void
}

export function ComponentName({ title, onClose }: ComponentProps) {
  // Component logic
}

// For forwardRef components (UI library pattern)
export const ComponentName = forwardRef<HTMLDivElement, ComponentProps>(
  ({ className, ...props }, ref) => {
    return <div ref={ref} className={cn("base-classes", className)} {...props} />
  }
)
ComponentName.displayName = "ComponentName"
```

### Styling with Tailwind
```typescript
// ✅ ALWAYS use cn() utility for conditional classes
import { cn } from "@/lib/utils"

<div className={cn(
  "base-class another-class",
  isActive && "active-class",
  className // Allow prop-based overrides
)} />

// ✅ Use CSS variables for colors
<div className="bg-background text-foreground" />

// ❌ AVOID inline styles
<div style={{ color: 'red' }} /> // Don't do this
```

### TypeScript Guidelines
- **Current state**: `strict: false` in tsconfig.json (technical debt)
- **Goal**: Gradually enable strict mode
- Use `interface` for props and public APIs
- Use `type` for unions, intersections, utility types
- Avoid `any` - use `unknown` or proper types
- No `@ts-ignore` or `@ts-expect-error` without explanation

### Naming Conventions
- **Components**: PascalCase (`WindowManager`, `NewsWidget`)
- **Files**: 
  - Components: PascalCase (`Button.tsx`, `NewsWidget.tsx`)
  - Utilities: kebab-case (`utils.ts`, `api-client.ts`)
- **Variables/Functions**: camelCase (`handleClick`, `isLoading`)
- **Types/Interfaces**: PascalCase (`WindowProps`, `UserData`)
- **Constants**: UPPER_SNAKE_CASE (`API_BASE_URL`, `MAX_RETRIES`)

### State Management & Effects
```typescript
// ✅ Proper useEffect cleanup
useEffect(() => {
  const controller = new AbortController()
  
  fetchData({ signal: controller.signal })
  
  return () => controller.abort() // Cleanup
}, [dependency])

// ✅ Error state handling
const [data, setData] = useState<Data | null>(null)
const [error, setError] = useState<Error | null>(null)
const [isLoading, setIsLoading] = useState(false)

// ✅ Use useMemo for expensive computations
const filteredItems = useMemo(
  () => items.filter(predicate),
  [items, predicate]
)
```

### Error Handling
```typescript
// ✅ Async error handling
try {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const data = await response.json()
  return data
} catch (error) {
  console.error("Fetch failed:", error)
  setError(error instanceof Error ? error : new Error("Unknown error"))
}

// ❌ NEVER use console.log in production code
// Use proper error boundaries and error state instead
```

## Project-Specific Rules

### Component Libraries
- **UI Components**: Use shadcn/ui components from `@/components/ui/*`
  - 49 pre-built components available (Button, Dialog, Card, etc.)
  - All use Radix UI primitives for accessibility
- **Custom Components**: Desktop-specific components in `@/components/desktop/*`
  - Dock, NewsWidget, StickyNote, WindowManager, etc.

### Animation Standards
- **Primary**: Framer Motion for component animations
  ```typescript
  import { motion } from "framer-motion"
  
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.2 }}
  />
  ```
- **Secondary**: GSAP for complex timeline animations
- **Built-in**: Custom Tailwind keyframes (zoom-in, fade-in, accordion)

### Theme & Dark Mode
- **Default mode**: Dark mode (light mode also supported)
- **Implementation**: CSS variables with `.dark` class toggle
- **Colors**: Always use HSL variables
  ```typescript
  // ✅ Correct
  className="bg-background text-foreground border-border"
  
  // ❌ Wrong
  className="bg-gray-900 text-white border-gray-700"
  ```

### Performance Considerations
- **Images**: Optimize before adding (wallpaper.png is currently 11MB - known issue)
- **API Calls**: Batch requests, use AbortController for cleanup
- **Collision Detection**: Avoid running on every mousemove (use throttle/debounce)
- **Re-renders**: Use React.memo, useMemo, useCallback appropriately

## Known Issues & Technical Debt

### Critical (Fix Immediately)
1. **Security**: React Router ≤6.30.2 has CVE (Open Redirect → XSS)
   - Run `npm audit fix` to update to 6.30.3+
2. **Performance**: 11MB wallpaper image in `/public/wallpaper.png`
   - Compress to <500KB using tinypng.com or similar

### High Priority
1. **Memory Leaks**: TerminalView doesn't cleanup intervals
2. **N+1 Fetches**: NewsWidget fetches 30 articles simultaneously
3. **XSS Risk**: dangerouslySetInnerHTML used without sanitization

### Medium Priority
1. TypeScript strict mode disabled
2. No test suite (add Vitest + React Testing Library)
3. ESLint warnings in production code
4. Missing error boundaries

## Architecture Patterns

### File Structure
```
src/
├── components/
│   ├── ui/              # shadcn/ui library components
│   ├── desktop/         # macOS desktop components
│   └── views/           # Page content views
├── pages/               # Route pages (Index, Login, NotFound)
├── hooks/               # Custom React hooks
├── lib/                 # Utilities (utils.ts with cn())
└── index.css            # Global styles & CSS variables
```

### State Flow
- **Local state**: useState for component-specific data
- **URL state**: React Router for navigation state
- **No global state manager**: All state is local or lifted to parent components

### Routing Pattern
```typescript
import { BrowserRouter, Routes, Route } from "react-router-dom"

<Routes>
  <Route path="/" element={<Index />} />
  <Route path="/login" element={<Login />} />
  <Route path="*" element={<NotFound />} />
</Routes>
```

## AI Agent Specific Notes

- **When adding components**: Check if shadcn/ui component exists first
- **When styling**: Use existing CSS variables and Tailwind utilities
- **When fetching data**: Always add AbortController cleanup
- **When modifying types**: Consider strict mode compatibility
- **When adding animations**: Prefer Framer Motion over CSS transitions
- **Before committing**: Run `npm run lint` and fix all errors

## References
- TailwindCSS config: `tailwind.config.ts`
- TypeScript config: `tsconfig.json`
- ESLint config: `eslint.config.js`
- Design tokens: `src/index.css`
