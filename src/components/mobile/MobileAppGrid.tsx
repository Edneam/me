import { useState } from "react";
import { motion } from "framer-motion";
import { MOBILE_APPS, MOBILE_CONFIG } from "@/config/mobile";
import { MobileApp } from "./MobileApp";
import { cn } from "@/lib/utils";

interface MobileAppGridProps {
  onAppClick: (id: string) => void;
}

export const MobileAppGrid = ({ onAppClick }: MobileAppGridProps) => {
  const [currentPage, setCurrentPage] = useState(0);

  // Group apps by page
  const pages = [
    MOBILE_APPS.filter(app => app.page === 0),
    MOBILE_APPS.filter(app => app.page === 1)
  ];

  return (
    <div className="w-full h-full flex flex-col overflow-hidden relative">
      {/* Pages Container - Centered vertically and horizontally */}
      <div className="flex-1 w-full relative overflow-hidden">
        <motion.div 
          className="flex h-full w-full touch-pan-y" // Allow vertical scroll, capture horizontal
          animate={{ x: `-${currentPage * 100}%` }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          drag="x"
          dragConstraints={{ left: -window.innerWidth, right: 0 }}
          dragElastic={0.2}
          onDragEnd={(e, { offset, velocity }) => {
            const swipe = offset.x;

            if (swipe < -MOBILE_CONFIG.SWIPE_THRESHOLD && currentPage < pages.length - 1) {
              setCurrentPage(currentPage + 1);
            } else if (swipe > MOBILE_CONFIG.SWIPE_THRESHOLD && currentPage > 0) {
              setCurrentPage(currentPage - 1);
            }
          }}
        >
          {pages.map((pageApps, pageIndex) => (
            <div 
              key={pageIndex} 
              className="min-w-full h-full flex items-center justify-center"
            >
              <div className="w-full h-full flex items-center justify-center px-6 pb-40 pt-16">
                {pageIndex === 0 ? (
                   // Page 0: Perfect center alignment with 4 Apps surrounding text
                   <div className="grid grid-cols-2 gap-x-28 gap-y-8 items-center justify-items-center max-w-md mx-auto">
                     {/* Row 1: 2 Apps */}
                     <MobileApp {...pageApps[0]} onClick={onAppClick} />
                     <MobileApp {...pageApps[1]} onClick={onAppClick} />
                     
                   {/* Center Text */}
                   <div className="col-span-2 py-10 flex flex-col items-center justify-center text-center relative">
                     {/* Extra localized dark glow for legibility */}
                     <div className="absolute inset-0 bg-radial-gradient from-black/80 to-transparent blur-xl scale-150 z-0 pointer-events-none" />
                     
                     <div className="relative z-10 flex flex-col items-center">
                       <span className="text-2xl text-white font-light drop-shadow-[0_4px_12px_rgba(0,0,0,1)] [text-shadow:_0_0_30px_rgb(0_0_0_/_100%)]">
                         welcome to my
                       </span>
                       <span className="text-6xl font-serif italic text-white drop-shadow-[0_4px_16px_rgba(0,0,0,1)] [text-shadow:_0_0_40px_rgb(0_0_0_/_100%)] mt-1">
                         portfolio.
                       </span>
                     </div>
                   </div>

                     {/* Row 2: 2 Apps */}
                     <MobileApp {...pageApps[2]} onClick={onAppClick} />
                     <MobileApp {...pageApps[3]} onClick={onAppClick} />
                   </div>
                ) : (
                  // Page 1: Standard Grid
                  <div className="grid grid-cols-2 gap-x-16 gap-y-16 items-center justify-items-center max-w-md mx-auto">
                    {pageApps.map(app => (
                      <MobileApp key={app.id} {...app} onClick={onAppClick} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Page Indicators - Fixed Position Above Dock */}
      <div 
        className="absolute left-0 right-0 flex items-center justify-center gap-2 z-30"
        style={{ bottom: `${MOBILE_CONFIG.DOCK_HEIGHT + 50}px` }} // Raised higher
      >
        {pages.map((_, idx) => (
          <div 
            key={idx}
            className={cn(
              "w-2 h-2 rounded-full transition-colors duration-300",
              currentPage === idx ? "bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]" : "bg-white/30"
            )}
          />
        ))}
      </div>
    </div>
  );
};
