import { Rnd } from "react-rnd";
import { X } from "lucide-react";
import { ReactNode, useState } from "react";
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

export const FinderWindow = ({
  id,
  children,
  defaultPosition,
  defaultSize = { width: 700, height: 460 },
  zIndex = 10,
  onClose,
  onFocus,
  contentClassName,
}: FinderWindowProps) => {
  const [initialPosition] = useState(() => {
    if (defaultPosition) {
      return defaultPosition;
    }
    
    const width = typeof defaultSize.width === 'number' ? defaultSize.width : 700;
    const height = typeof defaultSize.height === 'number' ? defaultSize.height : 460;
    
    const x = Math.floor(Math.random() * Math.max(0, window.innerWidth - width - 40));
    const y = Math.floor(Math.random() * Math.max(0, window.innerHeight - height - 120));
    
    return { x: x + 20, y: y + 40 };
  });

  return (
    <Rnd
      default={{ x: initialPosition.x, y: initialPosition.y, width: defaultSize.width, height: defaultSize.height }}
      minWidth={420}
      minHeight={280}
      bounds="parent"
      enableResizing={{ top:true, right:true, bottom:true, left:true, topRight:true, bottomRight:true, bottomLeft:true, topLeft:true }}
      style={{ zIndex }}
      onMouseDown={() => onFocus?.(id)}
      className="bg-black/10 backdrop-blur-2xl border border-white/10 rounded-xl shadow-2xl overflow-hidden cursor-move active:cursor-grabbing"
    >
      <div className="h-full w-full animate-fade-in relative">
        <button 
          aria-label="Close" 
          onClick={() => onClose(id)} 
          className="absolute top-2 right-2 h-6 w-6 rounded-full bg-red-500/80 hover:bg-red-500 flex items-center justify-center z-10 transition-colors"
        >
          <X className="h-4 w-4 text-black/70" />
        </button>
        <main className={cn("h-full overflow-auto bg-transparent", contentClassName)}>
          {children}
        </main>
      </div>
    </Rnd>
  );
};