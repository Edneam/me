import { Rnd } from "react-rnd";
import { X, Maximize2 } from "lucide-react";
import { ReactNode, useState, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface FinderWindowProps {
  id: string;
  children: ReactNode;
  defaultPosition?: { x: number; y: number };
  defaultSize?: { width: number | string; height: number | string };
  zIndex?: number;
  onClose: (id: string) => void;
  onFocus?: (id: string) => void;
  contentClassName?: string;
}

export const FinderWindow = forwardRef<Rnd, FinderWindowProps>(({
  id,
  children,
  defaultPosition,
  defaultSize = { width: 700, height: 460 },
  zIndex = 10,
  onClose,
  onFocus,
  contentClassName,
}, ref) => {
  const [initialPosition] = useState(() => {
    if (defaultPosition) {
      return defaultPosition;
    }

    const width = typeof defaultSize.width === 'number' ? defaultSize.width : 700;
    const height = typeof defaultSize.height === 'number' ? defaultSize.height : 460;

    // Ensure window stays within viewport bounds with padding
    const maxX = Math.max(40, window.innerWidth - width - 40);
    const maxY = Math.max(60, window.innerHeight - height - 120);

    const x = Math.max(20, Math.min(Math.floor(Math.random() * maxX), maxX));
    const y = Math.max(40, Math.min(Math.floor(Math.random() * maxY), maxY));

    return { x, y };
  });

  return (
    <Rnd
      ref={ref}
      default={{ x: initialPosition.x, y: initialPosition.y, width: defaultSize.width, height: defaultSize.height }}
      minWidth={420}
      minHeight={280}
      bounds="parent"
      enableResizing={{ top: true, right: true, bottom: true, left: true, topRight: true, bottomRight: true, bottomLeft: true, topLeft: true }}
      style={{ zIndex }}
      onMouseDown={() => onFocus?.(id)}
      className="bg-black/10 backdrop-blur-2xl border border-white/10 rounded-xl shadow-2xl overflow-hidden"
      dragHandleClassName="finder-drag-handle"
    >
      <div className="h-full w-full flex flex-col animate-fade-in">
        {/* Window Header */}
        <header className="finder-drag-handle h-9 bg-transparent flex-shrink-0 flex items-center px-3 cursor-move active:cursor-grabbing">
          <div className="flex items-center gap-2">
            <button
              aria-label="Close"
              onClick={() => onClose(id)}
              className="h-3.5 w-3.5 rounded-full bg-red-500 border border-red-600/50 flex items-center justify-center group"
            >
              <X className="h-2 w-2 text-black/60 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
            <button
              aria-label="Minimize"
              disabled
              className="h-3.5 w-3.5 rounded-full bg-yellow-500 border border-yellow-600/50 flex items-center justify-center group"
            >
              <svg className="h-2 w-2 text-black/60 opacity-0 group-hover:opacity-100 transition-opacity" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 4H7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /></svg>
            </button>
            <button
              aria-label="Maximize"
              disabled
              className="h-3.5 w-3.5 rounded-full bg-green-500 border border-green-600/50 flex items-center justify-center group"
            >
              <Maximize2 className="h-2 w-2 text-black/60 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          </div>
        </header>

        {/* Window Content */}
        <main className={cn("flex-1 overflow-auto bg-transparent", contentClassName)}>
          {children}
        </main>
      </div>
    </Rnd>
  );
});

FinderWindow.displayName = "FinderWindow";