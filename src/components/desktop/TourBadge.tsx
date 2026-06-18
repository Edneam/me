import { useEffect, useState } from "react";
import { HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTour } from "@/hooks/useTour";

const PULSE_DURATION_MS = 30_000; // first 30s only

export const TourBadge = () => {
  const { start, status } = useTour();
  const [pulse, setPulse] = useState(status === "unseen");

  useEffect(() => {
    if (status !== "unseen") {
      setPulse(false);
      return;
    }
    setPulse(true);
    const t = setTimeout(() => setPulse(false), PULSE_DURATION_MS);
    return () => clearTimeout(t);
  }, [status]);

  const label = status === "unseen" ? "new here? 30s tour" : "replay tour";

  return (
    <button
      onClick={() => start()}
      className="relative h-6 w-6 flex items-center justify-center rounded-full hover:bg-white/10 text-foreground/70 hover:text-foreground transition-colors"
      aria-label={label}
      title={label}
    >
      {pulse && (
        <>
          <span className="absolute inset-0 rounded-full bg-[#ff0040]/30 animate-ping" />
          <span className="absolute inset-0 rounded-full bg-[#ff0040]/15" />
        </>
      )}
      <HelpCircle className={cn("h-4 w-4 relative", pulse && "text-[#ff0040]")} />
    </button>
  );
};
