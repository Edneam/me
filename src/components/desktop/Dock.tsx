import { useMemo, useRef, useState, forwardRef, MouseEvent, useCallback } from "react";
import { LucideIcon } from "lucide-react";

interface DockItem {
  id: string;
  label: string;
  Icon?: LucideIcon;
  imgSrc?: string;
  onClick: (id: string, event?: React.MouseEvent<HTMLButtonElement>) => void;
}

interface DockProps {
  items: DockItem[];
  withDefaults?: boolean;
}

export const Dock = forwardRef<HTMLDivElement, DockProps>(({ items, withDefaults = true }, ref) => {
  const dockRef = useRef<HTMLDivElement | null>(null);
  const iconRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [mouseX, setMouseX] = useState<number | null>(null);
  const lastUpdateTime = useRef<number>(0);

  const allItems = useMemo(() => {
    const defaultItems: DockItem[] = withDefaults ? [{ id: "_trash", label: "Trash", imgSrc: "/trash.png", onClick: () => {} }] : [];
    return [...items, ...defaultItems];
  }, [items, withDefaults]);

  // Throttled mouse move handler (~60fps)
  const handleMouseMove = useCallback((e: MouseEvent<HTMLDivElement>) => {
    const now = performance.now();
    if (now - lastUpdateTime.current < 16) return; // ~60fps throttle
    lastUpdateTime.current = now;

    if (dockRef.current) {
      const rect = dockRef.current.getBoundingClientRect();
      setMouseX(e.clientX - rect.left);
    }
  }, []);

  const handleMouseLeave = () => {
    setMouseX(null);
  };

  return (
    <div ref={ref} className="pointer-events-auto fixed left-1/2 -translate-x-1/2 bottom-4 z-[60]">
      <div
        ref={dockRef}
        data-tour="dock"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="glass-panel rounded-[28px] px-3 py-2 shadow-2xl flex items-end gap-2"
      >
        {allItems.map(({ id, label, Icon, imgSrc, onClick }, i) => {
          let scale = 1;
          let lift = 0;
          const DOCK_MAGNIFICATION = 60; // Max magnification percentage
          const DOCK_RADIUS = 100;       // Radius of the magnification effect

          if (dockRef.current && mouseX !== null) {
            const icon = iconRefs.current[i];
            if (icon) {
              const iconRect = icon.getBoundingClientRect();
              const dockRect = dockRef.current.getBoundingClientRect();
              const iconCenterX = iconRect.left - dockRect.left + iconRect.width / 2;
              
              const distance = Math.abs(mouseX - iconCenterX);
              const normalizedDistance = distance / DOCK_RADIUS;

              if (normalizedDistance < 1) {
                // Use a cosine-based curve for a smooth falloff
                const scaleFactor = (Math.cos(normalizedDistance * Math.PI) + 1) / 2;
                scale = 1 + (DOCK_MAGNIFICATION / 100) * scaleFactor;
                lift = (DOCK_MAGNIFICATION / 2) * scaleFactor;
              }
            }
          }

          return (
            <button
              key={id}
              ref={(el) => (iconRefs.current[i] = el)}
              onClick={(e) => onClick(id, e)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onClick(id);
                }
              }}
              className="group relative flex flex-col items-center gap-1 outline-none focus:outline-none"
              aria-label={label}
              tabIndex={0}
              style={{
                transform: `translateY(${-lift}px)`,
                transition: "transform 150ms ease-out",
              }}
            >
              <div
                className="relative h-12 w-12 flex items-center justify-center will-change-transform"
                style={{
                  transform: `scale(${scale})`,
                  transition: "transform 150ms ease-out",
                }}
              >
                {imgSrc ? (
                  <img src={imgSrc} alt={label} className="h-full w-full object-contain" />
                ) : (
                  Icon && <Icon className="h-7 w-7 text-foreground" />
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
});

Dock.displayName = "Dock";