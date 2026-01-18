import { useState, useEffect } from "react";
import { Battery, Wifi, Signal } from "lucide-react";

export const MobileStatusBar = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-11 px-6 flex justify-between items-center z-50 text-white text-xs font-medium mix-blend-difference">
      <div className="w-20">
        <span>
          {time.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }).replace(/\s[AP]M/, '')}
        </span>
      </div>
      <div className="flex items-center gap-1.5">
        <Signal className="w-3.5 h-3.5" strokeWidth={2.5} />
        <Wifi className="w-3.5 h-3.5" strokeWidth={2.5} />
        <Battery className="w-5 h-5" strokeWidth={2} />
      </div>
    </div>
  );
};
