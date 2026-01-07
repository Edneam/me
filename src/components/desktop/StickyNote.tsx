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
      className="rounded-md shadow-2xl overflow-hidden z-10 cursor-pointer active:cursor-grabbing transition-transform duration-200 ease-in-out hover:scale-105 hover:-rotate-2"
      style={{
        transition: isDragging ? 'none' : 'transform 0.2s ease-in-out, all 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      <div className="h-full bg-[hsl(var(--stickynote))] text-black/80 p-3">
        <div className="mb-2 font-semibold">To‑Do</div>
        <ul className="text-sm space-y-1 list-disc list-inside">
          <li className="line-through">Ship this portfolio</li>
          <li>Drink Black Coffee</li>
          <li>Update projects</li>
          <li>Explore new tools</li>
          <li className="line-through">My Girlfriend</li>
          <li className="line-through">69 seconds of thinking</li>
        </ul>
      </div>
    </Rnd>
  );
};