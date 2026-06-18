import { useIsMobile } from "@/hooks/use-mobile";
import { Suspense, lazy, useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

// Code-split: mobile and desktop ship separately. Cuts the initial JS each platform pulls.
const DesktopLayout = lazy(() =>
  import("@/components/desktop/DesktopLayout").then(m => ({ default: m.DesktopLayout }))
);
const MobileLayout = lazy(() =>
  import("@/components/mobile/MobileLayout").then(m => ({ default: m.MobileLayout }))
);

const Fallback = () => (
  <div className="h-screen w-full flex items-center justify-center bg-black">
    <Loader2 className="h-6 w-6 text-white/40 animate-spin" />
  </div>
);

export const ResponsiveLayout = () => {
  const isMobile = useIsMobile();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null; // Prevent hydration mismatch

  return (
    <Suspense fallback={<Fallback />}>
      {isMobile ? <MobileLayout /> : <DesktopLayout />}
    </Suspense>
  );
};
