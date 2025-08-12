import { Rnd } from "react-rnd";

export const StickyNote = () => {
  return (
    <Rnd
      default={{ x: 24, y: 80, width: 260, height: 280 }}
      bounds="parent"
      enableResizing={{ bottom: true, right: true, bottomRight: true }}
      className="rounded-md shadow-xl overflow-hidden"
    >
      <div className="h-full bg-[hsl(var(--stickynote))] text-black/80 p-3">
        <div className="mb-2 font-semibold">To‑Do</div>
        <ul className="text-sm space-y-1 list-disc list-inside">
          <li>Ship this portfolio</li>
          <li>Drink water</li>
          <li>Update projects</li>
          <li>Create new case study</li>
          <li>Explore new tools</li>
        </ul>
      </div>
    </Rnd>
  );
};
