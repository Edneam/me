import { useIsMobile } from "@/hooks/use-mobile";
import { DesktopLayout } from "@/components/desktop/DesktopLayout";
import { MobileLayout } from "@/components/mobile/MobileLayout";
import { useEffect, useState } from "react";

export const ResponsiveLayout = () => {
  const isMobile = useIsMobile();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null; // Prevent hydration mismatch

  return isMobile ? <MobileLayout /> : <DesktopLayout />;
};
