import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, MotionValue } from "framer-motion";
import { LucideIcon } from "lucide-react";

type DockItemData = {
  id: string;
  label: string;
  Icon?: LucideIcon;
  imgSrc?: string;
  onClick: () => void;
};

type DockProps = {
  items: DockItemData[];
};

const DockItem = ({ children, mouseX }: { children: React.ReactNode; mouseX: MotionValue<number | null> }) => {
  const ref = useRef<HTMLDivElement>(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val ? val - bounds.x - bounds.width / 2 : 0;
  });

  const scaleSync = useTransform(distance, [-100, 0, 100], [1, 1.75, 1]);
  const scale = useSpring(scaleSync, { mass: 0.1, stiffness: 150, damping: 12 });

  return (
    <motion.div
      ref={ref}
      style={{ scale }}
      className="w-12 h-12 flex items-center justify-center"
    >
      {children}
    </motion.div>
  );
};

export const Dock = ({ items }: DockProps) => {
  const dockRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue<number | null>(null);

  return (
    <div
      ref={dockRef}
      onMouseMove={(e) => mouseX.set(e.nativeEvent.x)}
      onMouseLeave={() => mouseX.set(null)}
      className="fixed bottom-2 left-1/2 -translate-x-1/2 flex items-end h-20 pb-2 gap-2 rounded-2xl glass-panel px-3 z-50"
    >
      {items.map((item) => (
        <DockItem key={item.id} mouseX={mouseX}>
          <button
            onClick={item.onClick}
            className="h-full w-full flex flex-col items-center justify-center gap-1 group"
            aria-label={item.label}
          >
            <div
              className="relative h-full w-full rounded-[22%] bg-secondary/60 border border-border/50 flex items-center justify-center shadow-md will-change-transform overflow-hidden"
            >
              {item.imgSrc ? (
                <img src={item.imgSrc} alt={item.label} className="h-full w-full object-cover" />
              ) : (
                item.Icon && <item.Icon className="h-[55%] w-[55%] text-foreground" />
              )}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md bg-background/80 backdrop-blur-sm text-xs font-medium text-foreground opacity-0 group-hover:opacity-100 group-hover:-translate-y-5 transition-all duration-200 pointer-events-none">
                {item.label}
              </div>
            </div>
          </button>
        </DockItem>
      ))}
    </div>
  );
};