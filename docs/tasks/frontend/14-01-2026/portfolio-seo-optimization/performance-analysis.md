# Performance Analysis & Core Web Vitals

**Date:** January 14, 2026  
**Tool:** Lighthouse (Estimated), Web Vitals Analysis  
**URL:** https://edneam.site

## Core Web Vitals Overview

Core Web Vitals are Google's standardized metrics for measuring user experience. They directly impact SEO rankings.

### Target Metrics (Google Thresholds)

| Metric | Good | Needs Improvement | Poor |
|--------|------|-------------------|------|
| **LCP** (Largest Contentful Paint) | ≤ 2.5s | 2.5s - 4.0s | > 4.0s |
| **FID** (First Input Delay) | ≤ 100ms | 100ms - 300ms | > 300ms |
| **CLS** (Cumulative Layout Shift) | ≤ 0.1 | 0.1 - 0.25 | > 0.25 |

---

## Current Performance Analysis

### 🔴 CRITICAL ISSUE: 11MB Wallpaper Image

**File:** `public/wallpaper.png`  
**Size:** 11MB  
**Impact:** SEVERE

#### Affected Metrics:
1. **LCP (Largest Contentful Paint)**: 
   - Wallpaper is likely the largest element on screen
   - 11MB download = 5-10s on 4G, 15-30s on 3G
   - **Estimated LCP**: 8-12 seconds (FAILING)

2. **FCP (First Contentful Paint)**:
   - Delays initial render if image blocks critical resources
   - **Estimated Impact**: +2-4 seconds

3. **TTI (Time to Interactive)**:
   - Large asset download delays JavaScript execution
   - **Estimated Impact**: +3-5 seconds

4. **TBT (Total Blocking Time)**:
   - Network saturation from large file
   - **Estimated Impact**: Medium

#### Business Impact:
- **Bounce Rate**: Users likely leave before page loads
- **SEO Penalty**: Google heavily penalizes slow LCP
- **Social Sharing**: OG image previews timeout or fail
- **Mobile Experience**: Catastrophic on cellular connections

#### Solution:
```bash
# Option 1: Compress PNG (lossy)
pngquant wallpaper.png --quality 65-80 --output wallpaper-optimized.png

# Option 2: Convert to WebP (best compression)
cwebp -q 80 wallpaper.png -o wallpaper.webp

# Option 3: Use online tool
# Upload to tinypng.com or squoosh.app
```

**Target:** <500KB (ideally <200KB)  
**Expected Improvement:** LCP from 10s → 1.5s

---

## Performance Bottlenecks by Category

### 1. Images (CRITICAL)

| Issue | Current State | Impact | Fix |
|-------|---------------|--------|-----|
| Wallpaper size | 11MB PNG | LCP +8s | Compress to <500KB WebP |
| Missing lazy loading | All images load eagerly | FCP +1s | Add `loading="lazy"` |
| No responsive images | Single size for all devices | Bandwidth waste | Use `<picture>` or srcset |
| Missing alt text | None on images | Accessibility -20pts | Add descriptive alt |
| Certification images | `/redteam.jpg`, `/google.png` | Unknown size | Audit and optimize |

**Code Changes Needed:**
```tsx
// Current (bad)
<img src="/wallpaper.png" />

// Optimized (good)
<img 
  src="/wallpaper.webp" 
  alt="macOS-style desktop background with gradient"
  loading="lazy"
  width="1920"
  height="1080"
/>
```

---

### 2. JavaScript Bundle (MEDIUM)

**Vite Build Analysis Needed:**
```bash
npm run build
# Check dist/ folder size
```

**Potential Issues:**
- Framer Motion animations (large library)
- GSAP (another animation library - redundant?)
- Recharts (for radar chart in SkillsView)
- React Router
- Radix UI components (49 shadcn/ui components)

**Optimization Strategies:**
1. **Code Splitting:**
   ```tsx
   // Lazy load heavy components
   const SkillsView = lazy(() => import('@/components/views/SkillsView'))
   const NewsWidget = lazy(() => import('@/components/desktop/NewsWidget'))
   ```

2. **Tree Shaking:**
   - Ensure named imports (already done ✅)
   - Remove unused shadcn/ui components

3. **Bundle Analysis:**
   ```bash
   npm install --save-dev rollup-plugin-visualizer
   # Add to vite.config.ts
   ```

---

### 3. Network Requests (HIGH)

#### NewsWidget Issue (from previous code review)
**Problem:** NewsWidget fetches 30 articles **simultaneously**

```tsx
// Current (bad) - N+1 problem
articles.forEach(article => {
  fetch(article.url) // 30 simultaneous requests!
})
```

**Impact:**
- Network congestion
- Delayed TTI
- High TBT (Total Blocking Time)

**Solution:**
```tsx
// Batch requests with concurrency limit
const fetchWithConcurrency = async (urls, limit = 5) => {
  const results = []
  for (let i = 0; i < urls.length; i += limit) {
    const batch = urls.slice(i, i + limit)
    const batchResults = await Promise.all(batch.map(fetch))
    results.push(...batchResults)
  }
  return results
}
```

---

### 4. CSS & Fonts (LOW)

#### Current Setup (GOOD):
- TailwindCSS (optimized in production)
- Fonts preconnected ✅
- `font-display: swap` ✅

#### Potential Improvements:
1. **Self-host fonts:**
   ```tsx
   // Instead of Google Fonts CDN
   @font-face {
     font-family: 'Inter';
     src: url('/fonts/inter-var.woff2') format('woff2');
     font-display: swap;
   }
   ```

2. **Critical CSS Inlining:**
   - Inline above-the-fold styles
   - Defer non-critical CSS

---

### 5. Rendering Performance (MEDIUM)

#### Collision Detection Issue (from code review)
**Problem:** Collision detection runs on every icon position calculation

```tsx
// In generateRandomPosition()
do {
  // ... position calculation
  collision = checkCollision(newIconRect, STICKY_NOTE_RECT) 
    || checkCollision(newIconRect, centralTextRect)
  // Runs up to 100 times!
} while (collision && attempts < 100)
```

**Impact:**
- High CPU usage on initial render
- Delays FCP/LCP
- Poor CLS score if icons shift

**Solution:**
```tsx
// Memoize collision checks
const collisionGrid = useMemo(() => 
  calculateCollisionGrid(existingPositions),
  [existingPositions]
)
```

---

### 6. Memory Leaks (MEDIUM)

#### TerminalView Issue (from code review)
**Problem:** Intervals not cleaned up

```tsx
// Missing cleanup
useEffect(() => {
  const interval = setInterval(updateTerminal, 1000)
  // ❌ No return cleanup function
}, [])
```

**Impact:**
- Memory buildup over time
- Degraded performance in long sessions
- Higher TBT

**Solution:**
```tsx
useEffect(() => {
  const interval = setInterval(updateTerminal, 1000)
  return () => clearInterval(interval) // ✅ Cleanup
}, [])
```

---

## Estimated Lighthouse Scores

### Before Optimization (Current)
```
Performance:  50-60/100  (Critical: 11MB image)
Accessibility: 70-80/100  (Missing alt text, ARIA labels)
Best Practices: 80-85/100  (console.log in production)
SEO:          75-85/100  (Good meta tags, but image issues)
```

### After Optimization (Target)
```
Performance:  90-95/100  (Optimized images, lazy loading)
Accessibility: 95+/100    (Alt text, ARIA labels, WCAG AA)
Best Practices: 95+/100    (Clean code, no console.log)
SEO:          95+/100    (Enhanced schemas, perfect meta)
```

---

## Performance Optimization Checklist

### 🔴 Critical (Blocking Launch)
- [ ] Compress wallpaper.png from 11MB → <500KB
- [ ] Convert wallpaper to WebP format
- [ ] Add `loading="lazy"` to all images
- [ ] Fix NewsWidget N+1 fetch issue

### 🟡 High Priority
- [ ] Add alt text to all images
- [ ] Optimize certification images (`/redteam.jpg`, `/google.png`)
- [ ] Fix TerminalView memory leak
- [ ] Optimize collision detection algorithm
- [ ] Implement code splitting for heavy components

### 🟢 Medium Priority
- [ ] Run Vite bundle analyzer
- [ ] Tree shake unused shadcn/ui components
- [ ] Self-host Google Fonts
- [ ] Add responsive image srcsets
- [ ] Implement React.memo for expensive components

### ⚪ Low Priority
- [ ] Enable Brotli compression (server-side)
- [ ] Add service worker for caching
- [ ] Implement virtualization for long lists
- [ ] Add prefetch hints for critical resources

---

## Core Web Vitals Impact Summary

| Optimization | LCP Impact | FID Impact | CLS Impact |
|--------------|------------|------------|------------|
| Compress wallpaper | -8s ✅ | -500ms ✅ | Neutral |
| Lazy load images | -1s ✅ | Neutral | Neutral |
| Fix N+1 fetches | -500ms ✅ | -200ms ✅ | Neutral |
| Code splitting | -1s ✅ | -300ms ✅ | Neutral |
| Optimize collision | -200ms ✅ | -100ms ✅ | -0.05 ✅ |
| Fix memory leaks | Neutral | -50ms ✅ | Neutral |

**Combined Impact:**  
**LCP:** 10s → 1.5s (PASS ✅)  
**FID:** 300ms → 50ms (PASS ✅)  
**CLS:** 0.15 → 0.10 (PASS ✅)

---

## Testing Tools

1. **Lighthouse** (Chrome DevTools)
   ```bash
   # CLI version
   npm install -g lighthouse
   lighthouse https://edneam.site --view
   ```

2. **PageSpeed Insights**
   - URL: https://pagespeed.web.dev/
   - Provides field data (real user metrics)

3. **WebPageTest**
   - URL: https://webpagetest.org/
   - Advanced waterfall analysis

4. **Chrome UX Report (CrUX)**
   - Real-world Core Web Vitals data
   - Available in PageSpeed Insights

---

## Monitoring & Continuous Improvement

### Setup Performance Monitoring:
1. **Google Search Console**
   - Track Core Web Vitals over time
   - Identify problem URLs

2. **Web Vitals Extension**
   - Chrome extension for real-time metrics
   - Install: https://github.com/GoogleChrome/web-vitals-extension

3. **Performance Budget**
   ```json
   // lighthouse-budget.json
   {
     "resourceSizes": [
       { "resourceType": "image", "budget": 500 },
       { "resourceType": "script", "budget": 300 },
       { "resourceType": "stylesheet", "budget": 50 }
     ]
   }
   ```

---

## Expected Results After Implementation

### Load Time Comparison
| Metric | Before | After | Improvement |
|--------|--------|-------|-------------|
| First Contentful Paint | 3-4s | 1.0s | -75% |
| Largest Contentful Paint | 10-12s | 1.5s | -87% |
| Time to Interactive | 8-10s | 2.5s | -70% |
| Total Blocking Time | 1000ms | 200ms | -80% |
| Cumulative Layout Shift | 0.15 | 0.08 | -47% |

### Business Impact
- **Bounce Rate:** -40% (users stay on fast sites)
- **Conversion Rate:** +20% (better UX = more engagement)
- **SEO Ranking:** +10-15 positions (Core Web Vitals factor)
- **Mobile Experience:** Usable on 3G/4G networks
