import { useEffect, useLayoutEffect, useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTour, TOUR_STEPS, type TourStep } from "@/hooks/useTour";

interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

const PADDING = 12;
const NOTE_W = 320;
const NOTE_H = 120;
const ARROW_LEN = 90;

// Find the target rect from a selector. Returns null if not in DOM yet.
const measure = (selector: string): Rect | null => {
  const el = document.querySelector(selector) as HTMLElement | null;
  if (!el) return null;
  const r = el.getBoundingClientRect();
  if (r.width === 0 || r.height === 0) return null;
  return { x: r.x, y: r.y, width: r.width, height: r.height };
};

// Position the note panel based on placement preference + viewport bounds.
// Offset must clear the arrow (ARROW_LEN + GAP = ~104px).
const placeNote = (rect: Rect, placement: TourStep["notePlacement"]) => {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const cx = rect.x + rect.width / 2;
  const cy = rect.y + rect.height / 2;
  const OFFSET = 120;

  let x = cx - NOTE_W / 2;
  let y = cy - NOTE_H / 2;

  if (placement === "top") {
    x = cx - NOTE_W / 2;
    y = rect.y - NOTE_H - OFFSET;
  } else if (placement === "bottom") {
    x = cx - NOTE_W / 2;
    y = rect.y + rect.height + OFFSET;
  } else if (placement === "left") {
    x = rect.x - NOTE_W - OFFSET;
    y = cy - NOTE_H / 2;
  } else if (placement === "right") {
    x = rect.x + rect.width + OFFSET;
    y = cy - NOTE_H / 2;
  }

  // Clamp so the note never escapes the viewport.
  x = Math.max(16, Math.min(vw - NOTE_W - 16, x));
  y = Math.max(48, Math.min(vh - NOTE_H - 16, y));
  return { x, y };
};

// Curly SVG path. Each direction draws inside a square box of side ARROW_LEN.
// Path always ENDS at the arrowhead position so pathLength animation flows toward target.
const curlyPath = (arrow: TourStep["arrow"]) => {
  const A = ARROW_LEN;
  switch (arrow) {
    case "down":
      // top-mid -> bottom-mid, S-curl
      return `M${A / 2},0 C${A / 2 + 28},${A * 0.3} ${A / 2 - 28},${A * 0.7} ${A / 2},${A}`;
    case "up":
      // bottom-mid -> top-mid
      return `M${A / 2},${A} C${A / 2 - 28},${A * 0.7} ${A / 2 + 28},${A * 0.3} ${A / 2},0`;
    case "left":
      // right-mid -> left-mid
      return `M${A},${A / 2} C${A * 0.7},${A / 2 + 28} ${A * 0.3},${A / 2 - 28} 0,${A / 2}`;
    case "right":
    default:
      // left-mid -> right-mid
      return `M0,${A / 2} C${A * 0.3},${A / 2 - 28} ${A * 0.7},${A / 2 + 28} ${A},${A / 2}`;
  }
};

// Where the arrowhead tip sits (matches path endpoint) and the rotation that points TOWARD target.
const arrowHead = (arrow: TourStep["arrow"]) => {
  const A = ARROW_LEN;
  switch (arrow) {
    case "down":
      return { tip: [A / 2, A], rot: 90 };
    case "up":
      return { tip: [A / 2, 0], rot: -90 };
    case "left":
      return { tip: [0, A / 2], rot: 180 };
    case "right":
    default:
      return { tip: [A, A / 2], rot: 0 };
  }
};

interface ArrowOriginProps {
  rect: Rect;
  arrow: TourStep["arrow"];
}

// Position the arrow's SVG box so its tip lands a few px outside the target's edge.
const arrowOrigin = ({ rect, arrow }: ArrowOriginProps) => {
  const A = ARROW_LEN;
  const GAP = 14;
  switch (arrow) {
    case "down":
      // tip at (A/2, A) -> aim a bit above target's top edge so the arrow ends RIGHT AT the cutout border
      return { x: rect.x + rect.width / 2 - A / 2, y: rect.y - A - GAP };
    case "up":
      // tip at (A/2, 0) -> arrow head at the cutout's bottom edge
      return { x: rect.x + rect.width / 2 - A / 2, y: rect.y + rect.height + GAP };
    case "left":
      // tip at (0, A/2) -> arrow head at the cutout's right edge
      return { x: rect.x + rect.width + GAP, y: rect.y + rect.height / 2 - A / 2 };
    case "right":
    default:
      // tip at (A, A/2) -> arrow head at the cutout's left edge
      return { x: rect.x - A - GAP, y: rect.y + rect.height / 2 - A / 2 };
  }
};

const reduceMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export const Tour = () => {
  const { isOpen, stepIndex, next, prev, close } = useTour();
  const [rect, setRect] = useState<Rect | null>(null);
  const [viewport, setViewport] = useState({ w: 0, h: 0 });
  const rafRef = useRef<number | null>(null);

  const step = isOpen ? TOUR_STEPS[stepIndex] : null;

  // Track the active target's rect on every animation frame while the tour is open.
  // Cheap because the tour is short-lived and only one rect is measured.
  const tick = useCallback(() => {
    if (!step) return;
    const r = measure(step.selector);
    setRect((prev) => {
      if (!r) return null;
      if (
        prev &&
        prev.x === r.x &&
        prev.y === r.y &&
        prev.width === r.width &&
        prev.height === r.height
      ) {
        return prev;
      }
      return r;
    });
    rafRef.current = requestAnimationFrame(tick);
  }, [step]);

  useLayoutEffect(() => {
    if (!isOpen || !step) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      return;
    }
    setViewport({ w: window.innerWidth, h: window.innerHeight });
    setRect(measure(step.selector));
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isOpen, step, tick]);

  useEffect(() => {
    if (!isOpen) return;
    const onResize = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        close("dismissed");
      } else if (e.key === "ArrowRight" || e.key === "Enter") {
        e.preventDefault();
        next(TOUR_STEPS.length);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      }
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKey, true);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKey, true);
    };
  }, [isOpen, close, next, prev]);

  if (!isOpen || !step || !rect) return null;

  const note = placeNote(rect, step.notePlacement);
  const origin = arrowOrigin({ rect, arrow: step.arrow });
  const head = arrowHead(step.arrow);
  const calmMotion = reduceMotion();

  // Cutout coords with padding. Mask uses 1=visible, 0=hidden.
  const cutX = rect.x - PADDING;
  const cutY = rect.y - PADDING;
  const cutW = rect.width + PADDING * 2;
  const cutH = rect.height + PADDING * 2;

  return (
    <div className="fixed inset-0 z-[100] pointer-events-auto" aria-modal="true" role="dialog">
      {/* Dimmed backdrop with target cutout via SVG mask. */}
      <svg
        className="absolute inset-0 w-full h-full"
        width={viewport.w}
        height={viewport.h}
        aria-hidden="true"
      >
        <defs>
          <mask id="tour-mask">
            <rect width="100%" height="100%" fill="white" />
            <rect
              x={cutX}
              y={cutY}
              width={cutW}
              height={cutH}
              rx="10"
              ry="10"
              fill="black"
            />
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="rgba(0,0,0,0.7)"
          mask="url(#tour-mask)"
        />
        {/* Glow border around the cutout */}
        <rect
          x={cutX}
          y={cutY}
          width={cutW}
          height={cutH}
          rx="10"
          ry="10"
          fill="none"
          stroke="#ff0040"
          strokeWidth="1.5"
          style={{ filter: "drop-shadow(0 0 8px rgba(255,0,64,0.6))" }}
        />
      </svg>

      {/* Curly arrow */}
      <svg
        className="absolute pointer-events-none"
        style={{ left: origin.x, top: origin.y, width: ARROW_LEN, height: ARROW_LEN, overflow: "visible" }}
        aria-hidden="true"
      >
        <motion.path
          d={curlyPath(step.arrow)}
          fill="none"
          stroke="#ff0040"
          strokeWidth="2"
          strokeLinecap="round"
          initial={calmMotion ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={calmMotion ? { duration: 0 } : { duration: 0.6, ease: "easeOut" }}
          style={{ filter: "drop-shadow(0 0 4px rgba(255,0,64,0.5))" }}
        />
        <motion.polygon
          points="-6,-4 0,0 -6,4"
          fill="#ff0040"
          transform={`translate(${head.tip[0]} ${head.tip[1]}) rotate(${head.rot})`}
          initial={calmMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={calmMotion ? { duration: 0 } : { duration: 0.2, delay: 0.6 }}
          style={{ filter: "drop-shadow(0 0 4px rgba(255,0,64,0.6))" }}
        />
      </svg>

      {/* Note panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step.id}
          initial={calmMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={calmMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
          transition={calmMotion ? { duration: 0 } : { duration: 0.25 }}
          className={cn(
            "absolute bg-black/60 backdrop-blur-xl border border-[#ff0040]/40 rounded-xl shadow-2xl p-5",
            "flex flex-col gap-2"
          )}
          style={{
            left: note.x,
            top: note.y,
            width: NOTE_W,
            minHeight: NOTE_H,
            boxShadow: "0 0 30px rgba(255,0,64,0.15)",
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono tracking-widest text-[#ff0040]">
              [PROTOCOL_HINT {String(stepIndex + 1).padStart(2, "0")}/{String(TOUR_STEPS.length).padStart(2, "0")}]
            </span>
            <button
              onClick={() => close("dismissed")}
              className="p-1 rounded hover:bg-white/10 text-white/40 hover:text-white transition-colors"
              aria-label="Close tour"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="font-mono text-base text-white">{step.command}</div>
          <div
            className="text-sm text-white/60"
            style={{ fontFamily: "'Dancing Script', cursive", fontSize: "1.05rem", lineHeight: 1.3 }}
          >
            {step.flavor}
          </div>
          <div className="mt-2 flex items-center justify-between">
            <button
              onClick={() => close("dismissed")}
              className="text-xs text-white/40 hover:text-white/80 transition-colors"
            >
              Skip tour
            </button>
            <div className="flex items-center gap-2">
              {stepIndex > 0 && (
                <button
                  onClick={() => prev()}
                  className="text-xs text-white/60 hover:text-white px-3 py-1.5 rounded-md hover:bg-white/5 transition-colors"
                >
                  Back
                </button>
              )}
              <button
                onClick={() => next(TOUR_STEPS.length)}
                className="flex items-center gap-1.5 text-xs font-semibold text-white bg-[#ff0040] hover:bg-[#e6003a] px-3 py-1.5 rounded-md transition-colors"
              >
                {stepIndex === TOUR_STEPS.length - 1 ? "Done" : "Next"}
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
