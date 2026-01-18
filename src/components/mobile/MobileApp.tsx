import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { MOBILE_CONFIG } from "@/config/mobile";

interface MobileAppProps {
  id: string;
  label: string;
  icon: string;
  onClick: (id: string) => void;
  isWidget?: boolean;
}

export const MobileApp = ({ id, label, icon, onClick, isWidget }: MobileAppProps) => {
  return (
    <div className="flex flex-col items-center gap-2 z-20">
      <motion.button
        whileTap={{ scale: 0.85 }}
        onClick={() => onClick(id)}
        className={cn(
          "relative overflow-hidden rounded-[18px] active:scale-95 transition-transform shadow-lg",
          "after:absolute after:inset-0 after:bg-black/20 after:opacity-0 active:after:opacity-100 rounded-[18px]"
        )}
        style={{
          width: MOBILE_CONFIG.ICON_SIZE,
          height: MOBILE_CONFIG.ICON_SIZE,
        }}
      >
        <img 
          src={icon} 
          alt={label}
          className="w-full h-full object-cover rounded-[18px]"
          draggable={false}
        />
      </motion.button>
      {label && (
        <span className="text-[12px] font-bold text-white drop-shadow-[0_2px_8px_rgba(0,0,0,1)] tracking-tight text-center leading-tight max-w-[80px] [text-shadow:_0_0_20px_rgb(0_0_0_/_100%)]">
          {label}
        </span>
      )}
    </div>
  );
};
