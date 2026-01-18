import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

interface MobileFullScreenModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  className?: string;
}

export const MobileFullScreenModal = ({ 
  isOpen, 
  onClose, 
  children, 
  title,
  className 
}: MobileFullScreenModalProps) => {
  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className={cn(
            "fixed inset-0 z-50 bg-background text-foreground flex flex-col",
            className
          )}
        >
          {/* Header */}
          <div className="h-14 px-4 flex items-center justify-between border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-10">
            {title && (
              <h2 className="text-lg font-semibold absolute left-1/2 -translate-x-1/2">
                {title}
              </h2>
            )}
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={onClose}
              className="ml-auto rounded-full hover:bg-muted"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto overscroll-contain pb-safe">
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
