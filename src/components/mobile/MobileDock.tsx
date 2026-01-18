import { useRef } from "react";
import { motion } from "framer-motion";
import { MOBILE_CONFIG, MOBILE_DOCK_APPS } from "@/config/mobile";

interface MobileDockProps {
  onAppClick: (id: string) => void;
}

export const MobileDock = ({ onAppClick }: MobileDockProps) => {
  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-md z-40 flex flex-col items-center gap-3">
      <div className="relative w-full">
        {/* Premium macOS-style Glass Dock - Pure CSS */}
        <div
          className="relative w-full rounded-[32px] flex items-center justify-evenly px-4 overflow-hidden shadow-2xl"
          style={{
            height: `${MOBILE_CONFIG.ICON_SIZE + 24}px`,
            backgroundColor: "rgba(20, 20, 20, 0.4)",
            backdropFilter: "blur(20px) saturate(180%)",
            WebkitBackdropFilter: "blur(20px) saturate(180%)", // Safari support
            border: "1px solid rgba(255, 255, 255, 0.1)",
            boxShadow: "0 20px 40px rgba(0,0,0,0.4), inset 0 1px 0 0 rgba(255,255,255,0.1)"
          }}
        >
          {MOBILE_DOCK_APPS.map((app) => (
            <div key={app.id} className="flex flex-col items-center relative z-10">
              <motion.button
                whileTap={{ scale: 0.85 }}
                onClick={() => onAppClick(app.id)}
                className="relative overflow-hidden rounded-[18px] active:scale-95 transition-transform shadow-lg after:absolute after:inset-0 after:bg-black/10 after:opacity-0 active:after:opacity-100 rounded-[18px] mx-auto block"
                style={{
                  width: MOBILE_CONFIG.ICON_SIZE,
                  height: MOBILE_CONFIG.ICON_SIZE,
                }}
              >
                <img 
                  src={app.icon} 
                  alt={app.label}
                  className="w-full h-full object-cover rounded-[18px]"
                  draggable={false}
                />
              </motion.button>
            </div>
          ))}
        </div>

        {/* Labels - Outside (Matched Padding) */}
        <div className="absolute top-0 left-0 w-full h-full flex items-center justify-evenly px-4 pointer-events-none">
          {MOBILE_DOCK_APPS.map((app) => (
            <div key={`${app.id}-label`} className="relative flex flex-col items-center">
               <div style={{ width: MOBILE_CONFIG.ICON_SIZE, height: MOBILE_CONFIG.ICON_SIZE }} />
               <span 
                className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[12px] font-bold text-white drop-shadow-[0_2px_8px_rgba(0,0,0,1)] tracking-tight text-center whitespace-nowrap [text-shadow:_0_0_20px_rgb(0_0_0_/_100%)]"
              >
                {app.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
