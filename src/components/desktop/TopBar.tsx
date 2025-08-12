import { useEffect, useState } from "react";
import { Battery, Wifi, Search, Bell, Palette } from "lucide-react";

interface TopBarProps {
  onOpen?: (id: string) => void;
}

export const TopBar = ({ onOpen }: TopBarProps) => {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const update = () => {
      // EDIT: Date/time format (locale-aware)
      const now = new Date();
      const date = now.toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric" });
      const t = now.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
      setTime(`${date}  ${t}`);
    };
    update();
    const id = setInterval(update, 1000 * 15);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-[70]">
      <div className="w-full backdrop-blur-2xl bg-card/70 border-b border-border/60 px-4 h-9 flex items-center justify-between">
        <div className="flex items-center gap-4 text-sm">
          <span aria-hidden className="text-foreground/90 text-lg"></span>
          {/* EDIT: Top-left menu labels and targets */}
          <button className="story-link text-foreground/90" onClick={() => onOpen?.("about")}>Portfolio</button>
          <nav className="hidden sm:flex items-center gap-3 text-muted-foreground">
            <button onClick={() => onOpen?.("socials")} className="hover:text-foreground transition-colors">Socials</button>
            <button onClick={() => onOpen?.("resume")} className="hover:text-foreground transition-colors">Resume</button>
          </nav>
        </div>
        <div className="flex items-center gap-3 text-muted-foreground">
          <Battery className="h-4 w-4" />
          <Wifi className="h-4 w-4" />
          <Search className="h-4 w-4" />
          <Bell className="h-4 w-4" />
          <Palette className="h-4 w-4" />
          <span className="ml-2 text-xs sm:text-sm text-foreground/80 select-none">{time}</span>
        </div>
      </div>
    </header>
  );
};
