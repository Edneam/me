import { Rnd } from "react-rnd";
import { useState, useEffect } from "react";

const NOTE_WIDTH = 320;
const NOTE_HEIGHT = 240;
const PADDING_X = 40;
const PADDING_Y = 50; // Below TopBar

export const StickyNote = () => {
  const getPinnedPosition = () => ({
    x: PADDING_X,
    y: PADDING_Y,
  });

  const [position, setPosition] = useState(getPinnedPosition());
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (!isDragging) {
        setPosition(getPinnedPosition());
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isDragging]);

  const handleDragStart = () => {
    setIsDragging(true);
  };

  const handleDragStop = (_e: unknown, d: { x: number; y: number }) => {
    setIsDragging(false);
    setPosition(getPinnedPosition());
  };

  return (
    <Rnd
      position={position}
      onDragStart={handleDragStart}
      onDrag={(e, d) => {
        if (isDragging) {
          setPosition({ x: d.x, y: d.y });
        }
      }}
      onDragStop={handleDragStop}
      size={{ width: NOTE_WIDTH, height: NOTE_HEIGHT }}
      bounds="parent"
      enableResizing={false}
      className="rounded-xl overflow-hidden z-10 cursor-pointer active:cursor-grabbing transition-transform duration-200 ease-in-out hover:scale-105 border border-white/10 shadow-2xl backdrop-blur-md"
      style={{
        transition: isDragging ? 'none' : 'transform 0.2s ease-in-out, all 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      <div data-tour="stickynote" className="h-full bg-black/40 text-white/90 p-4">
        <div className="mb-3 font-semibold flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]"></div>
          To‑Do
        </div>
        <ul className="text-sm space-y-2 font-mono">
          <li className="flex items-center gap-2 opacity-50 line-through">
            <span>[x]</span> Ship this portfolio
          </li>
          <li className="flex items-center gap-2 opacity-50 line-through">
            <span>[x]</span> Bag a Brown Curly Baddie
          </li>
          <li className="flex items-center gap-2">
            <span>[ ]</span> Drink Black Coffee
          </li>
          <li className="flex items-center gap-2">
            <span>[ ]</span> Update projects
          </li>
          <li className="flex items-center gap-2">
            <span>[ ]</span> Explore new tools
          </li>
          <li className="flex items-center gap-2">
            <span>[ ]</span> Get a job
          </li>
        </ul>
      </div>
    </Rnd >
  );
};