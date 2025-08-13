import { cn } from "@/lib/utils";
import React, { useRef } from "react";
import { useMotionValue, useSpring, useTransform, motion } from "framer-motion";

type DockProps = React.ComponentProps<"div">;

const Dock = React.forwardRef<HTMLDivElement, DockProps>(
  ({ children, className, ...props }, ref) => {
    const mouseX = useMotionValue(Infinity);

    return (
      <div
        ref={ref}
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        {...props}
        className={cn(
          "mx-auto flex h-16 items-end gap-4 rounded-2xl bg-black/10 px-4 pb-3 backdrop-blur-md",
          className
        )}
      >
        {React.Children.map(children, (child) => {
          if (React.isValidElement(child)) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            return React.cloneElement(child as React.ReactElement<any>, { mouseX });
          }
          return child;
        })}
      </div>
    );
  }
);
Dock.displayName = "Dock";

type DockIconProps = React.ComponentProps<"div"> & {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  mouseX?: any;
};

const DockIcon = ({ children, className, mouseX, ...props }: DockIconProps) => {
  const ref = useRef<HTMLDivElement>(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-150, 0, 150], [40, 80, 40]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 150, damping: 12 });

  return (
    <motion.div
      ref={ref}
      style={{ width }}
      className={cn("flex aspect-square items-center justify-center rounded-full bg-neutral-700/50", className)}
      {...props}
    >
      {children}
    </motion.div>
  );
};
DockIcon.displayName = "DockIcon";

export { Dock, DockIcon };