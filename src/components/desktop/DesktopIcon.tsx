import { Rnd } from "react-rnd";
import { LucideIcon } from "lucide-react";

interface DesktopIconProps {
  id: string;
  label: string;
  Icon?: LucideIcon; // optional when using imgSrc
  imgSrc?: string;   // custom image icon (e.g., folder)
  defaultPosition?: { x: number; y: number };
  onOpen: (id: string) => void;
  onDragStop?: (id: string, x: number, y: number) => void;
}

export const DesktopIcon = ({ id, label, Icon, imgSrc, defaultPosition = { x: 60, y: 80 }, onOpen, onDragStop }: DesktopIconProps) => {
  return (
    <Rnd
      // EDIT: Starting position/size of each desktop icon (drag to move at runtime)
      default={{ x: defaultPosition.x, y: defaultPosition.y, width: 100, height: 110 }}
      bounds="parent"
      enableResizing={false}
      onDragStop={(_, data) => onDragStop?.(id, data.x, data.y)}
      className="cursor-pointer active:cursor-grabbing select-none text-center"
    >
      <div
        onDoubleClick={() => onOpen(id)}
        className="group relative rounded-md px-2 py-3"
        aria-label={label}
      >
        <div className="relative mx-auto h-14 w-14">
          <div className="pointer-events-none absolute inset-0 rounded-md border border-foreground/20 bg-foreground/10 opacity-0 transition group-hover:opacity-100" />
          <div className="flex items-center justify-center h-full w-full">
            {imgSrc ? (
              <img
                src={imgSrc}
                alt={`${label} folder icon`}
                className="h-12 w-12 object-contain"
                loading="lazy"
                width={48}
                height={48}
              />
            ) : (
              Icon && <Icon className="h-8 w-8 text-foreground" />
            )}
          </div>
        </div>
        <p className="mt-2 text-xs leading-tight">
          <span className="inline-block rounded px-2 py-0.5 bg-transparent text-foreground/90 transition group-hover:bg-[hsl(var(--selection))] group-hover:text-[hsl(var(--selection-foreground))]">
            {label}
          </span>
        </p>
      </div>
    </Rnd>
  );
};