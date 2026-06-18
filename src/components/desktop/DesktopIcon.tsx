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
  /** Optional marker so the onboarding tour can find this icon. */
  dataTour?: string;
}

export const DesktopIcon = ({ id, label, Icon, imgSrc, defaultPosition = { x: 60, y: 80 }, onOpen, onDragStop, dataTour }: DesktopIconProps) => {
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
        data-tour={dataTour}
        onDoubleClick={() => onOpen(id)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpen(id);
          }
        }}
        className="group relative rounded-md px-2 py-3 desktop-icon focus:outline-none"
        aria-label={label}
        tabIndex={0}
        role="button"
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
        <p className="mt-1 text-xs leading-tight font-medium text-center">
          <span className="inline-block rounded px-2 py-1 bg-black/70 text-white shadow-sm transition-colors group-hover:bg-blue-600 group-hover:text-white">
            {label}
          </span>
        </p>
      </div>
    </Rnd>
  );
};