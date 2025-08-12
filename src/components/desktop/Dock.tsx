import { useMemo, useRef, useState } from "react";
import { LucideIcon } from "lucide-react";

interface DockItem {
  id: string;
  label: string;
  Icon?: LucideIcon;
  imgSrc?: string;
  onClick: (id: string) => void;
}

interface DockProps {
  items: DockItem[];
  withDefaults?: boolean; // add a generic folder + trash like macOS
}

export const Dock = ({ items, withDefaults = true }: DockProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const btnRefs = useRef<HTMLButtonElement[]>([]);
  const [hovered, setHovered] = useState<number | null>(null);

  const allItems = useMemo(() => {
    return withDefaults ? [...items, { id: "_folder", label: "Folder", imgSrc: "/folder.png", onClick: () => console.log("Folder clicked") }, { id: "_trash", label: "Trash", imgSrc: "/trash.png", onClick: () => console.log("Trash clicked") }] : items;
  }, [items, withDefaults]);

  const handleLeave = () => setHovered(null);

  return (
    <div className="pointer-events-auto fixed left-1/2 -translate-x-1/2 bottom-4 z-[60]" onMouseLeave={handleLeave} ref={containerRef}>
      <div className="rounded-[28px] px-3 py-2 border border-border/60 shadow-2xl backdrop-blur-2xl bg-card/70 flex items-end gap-2">
        {allItems.map(({ id, label, Icon, imgSrc, onClick }, i) => {
          const scale = hovered === i ? 1.22 : 1;
          const lift = hovered === i ? 5 : 0;
          return (
            <button
              key={id}
              ref={(el) => { if (el) btnRefs.current[i] = el; }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => onClick(id)}
              className="group relative flex flex-col items-center gap-1 outline-none"
              aria-label={label}
              style={{ transform: `translateY(${-lift}px)`, transition: "transform 180ms cubic-bezier(0.22,1.2,0.36,1)" }}
            >
              <div
                className="relative h-12 w-12 rounded-[22%] bg-secondary/60 border border-border/50 flex items-center justify-center shadow-md will-change-transform overflow-hidden"
                style={{ transform: `scale(${scale})`, transition: "transform 180ms cubic-bezier(0.22,1.2,0.36,1)" }}
              >
                {imgSrc ? (
                  <img src={imgSrc} alt={label} className="h-full w-full object-cover" />
                ) : (
                  Icon && <Icon className="h-6 w-6 text-foreground" />
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/25 to-white/0 opacity-40 mix-blend-screen" />
              </div>
              <span
                className="pointer-events-none absolute -bottom-1.5 left-1/2 -translate-x-1/2 h-2 w-8 rounded-full bg-black/50 dark:bg-black/70 blur-md opacity-50"
                style={{ transform: `translateX(-50%) scaleX(${Math.max(1, scale)})`, transition: "transform 180ms cubic-bezier(0.22,1.2,0.36,1), opacity 150ms ease" }}
              />
              <span className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-foreground/10 px-2 py-1 text-xs text-foreground opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};