import { Rnd } from "react-rnd";
import { X, Minus, Maximize2 } from "lucide-react";
import { ReactNode, useState } from "react";
import { cn } from "@/lib/utils";

interface FinderWindowProps {
  id: string;
  title: string;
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
  title,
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
      dragHandleClassName="finder-drag"
      enableResizing={{ top:true, right:true, bottom:true, left:true, topRight:true, bottomRight:true, bottomLeft:true, topLeft:true }}
      style={{ zIndex }}
      onMouseDown={() => onFocus?.(id)}
      className="bg-black/10 backdrop-blur-2xl border border-white/10 rounded-xl shadow-2xl overflow-hidden"
    >
      <div className="h-full w-full animate-fade-in">
        <header className="finder-drag h-9 flex items-center gap-2 px-3 border-b border-white/10 cursor-pointer active:cursor-grabbing">
          <div className="flex items-center gap-2">
            <button aria-label="Close" onClick={() => onClose(id)} className="h-3 w-3 rounded-full bg-red-500/90 hover:brightness-110 transition" />
            <button aria-label="Minimize" className="h-3 w-3 rounded-full bg-yellow-400/90" />
            <button aria-label="Zoom" className="h-3 w-3 rounded-full bg-green-500/90" />
          </div>
          <div className="mx-auto text-sm text-muted-foreground select-none">
            {title}
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Minus className="h-4 w-4 opacity-0" />
            <Maximize2 className="h-4 w-4 opacity-0" />
            <X className="h-4 w-4 opacity-0" />
          </div>
        </header>
        <main className={cn("h-[calc(100%-2.25rem)] overflow-auto bg-transparent", contentClassName)}>
          {children}
        </main>
      </div>
    </Rnd>
  );
};