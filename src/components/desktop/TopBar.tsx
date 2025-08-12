import { Battery, Wifi } from "lucide-react";
import { Clock } from "./Clock";

// EDIT: Add onOpen prop
interface TopBarProps {
  onOpen?: (id: string) => void;
}

export const TopBar: React.FC<TopBarProps> = ({ onOpen }) => {
  return (
    <header className="fixed top-0 left-0 right-0 h-7 bg-background/30 backdrop-blur-md z-50 border-b border-white/10">
      <div className="h-full px-3 flex items-center justify-between">
        <div className="flex items-center gap-4 text-sm">
          <img src="/appulu.svg" alt="Apple Logo" className="h-4 w-4" />
          {/* EDIT: Top-left menu labels and targets */}
          <button className="story-link text-foreground/90" onClick={() => onOpen?.("about")}>Portfolio</button>
          <nav className="hidden sm:flex items-center gap-3 text-muted-foreground">
            <button className="story-link" onClick={() => onOpen?.("projects")}>File</button>
            <button className="story-link" onClick={() => onOpen?.("skills")}>Edit</button>
            <button className="story-link" onClick={() => onOpen?.("certs")}>View</button>
            <button className="story-link" onClick={() => onOpen?.("socials")}>Go</button>
            <button className="story-link" onClick={() => onOpen?.("education")}>Window</button>
            <button className="story-link" onClick={() => onOpen?.("resume")}>Help</button>
          </nav>
        </div>

        <div className="flex items-center gap-4 text-sm text-foreground/90">
          <Battery className="h-4 w-4" />
          <Wifi className="h-4 w-4" />
          <Clock />
        </div>
      </div>
    </header>
  );
};