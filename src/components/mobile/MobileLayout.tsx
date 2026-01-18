import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MOBILE_CONFIG, MOBILE_APPS, MOBILE_DOCK_APPS } from "@/config/mobile";
import { MobileStatusBar } from "./MobileStatusBar";
import { MobileDock } from "./MobileDock";
import { MobileAppGrid } from "./MobileAppGrid";
import { MobileFullScreenModal } from "./MobileFullScreenModal";
import LetterGlitch from "@/components/LetterGlitch";

// Content Views for Modals
import { MobileNews } from "@/components/mobile/widgets/MobileNews";
import { MobileQuotes } from "@/components/mobile/widgets/MobileQuotes";
import { MobileNotes } from "@/components/mobile/widgets/MobileNotes";
import { MobileProjects } from "@/components/mobile/views/MobileProjects";
import { MobileCerts } from "@/components/mobile/views/MobileCerts";
import { MobileEducation } from "@/components/mobile/views/MobileEducation";
import { MobileSocials } from "@/components/mobile/views/MobileSocials";
import { MobileSpotify } from "@/components/mobile/views/MobileSpotify";
import { MobileResume } from "@/components/mobile/views/MobileResume";
import { MobileAbout } from "@/components/mobile/views/MobileAbout";
import { MobileSkills } from "@/components/mobile/views/MobileSkills";
import { StickyNote } from "@/components/desktop/StickyNote";
import { projectsData, certificationsData } from "@/config/content";
import { ArrowLeft, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export const MobileLayout = () => {
  const [activeApp, setActiveApp] = useState<string | null>(null);
  const [drilledDownProjectId, setDrilledDownProjectId] = useState<string | null>(null);
  const [readmeContent, setReadmeContent] = useState<{ title: string; description: string } | null>(null);

  const handleAppClick = (id: string) => {
    setActiveApp(id);
  };

  const closeApp = () => {
    setActiveApp(null);
    setDrilledDownProjectId(null); // Reset drilldown when closing
    setReadmeContent(null);
  };

  const renderAppContent = () => {
    switch (activeApp) {
      case 'about':
        return <MobileAbout />;
      
      case 'skills':
        return <MobileSkills />;
        
      case 'socials':
        return <MobileSocials />;

      case 'projects':
        return <MobileProjects />;

      case 'certs':
        return <MobileCerts />;

      case 'education':
        return <MobileEducation />;

      case 'resume':
        return <MobileResume />;

      case 'spotify':
        return <MobileSpotify />;
        
      case 'news':
         return <MobileNews />;

      case 'anime':
          return <MobileQuotes />;

      case 'notes':
         return <MobileNotes />;

      default:
        return <div className="p-10 text-center">App Content Not Found</div>;
    }
  };

  const getTitle = () => {
     if (activeApp) {
        const app = [...MOBILE_APPS, ...MOBILE_DOCK_APPS].find(a => a.id === activeApp);
        return app?.label;
     }
     return "";
  }

  return (
    <div className="h-[100dvh] w-full overflow-hidden bg-black relative touch-none">
      {/* Letter Glitch as Background */}
      <div className="absolute inset-0 z-0">
        <LetterGlitch
          glitchSpeed={50}
          centerVignette={true}
          outerVignette={true}
          smooth={true}
        />
      </div>

      {/* Dark grid overlay for depth */}
      <div 
        className="absolute inset-0 z-[1] pointer-events-none opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)
          `,
          backgroundSize: '30px 30px'
        }}
      />

      <MobileStatusBar />

      <MobileAppGrid onAppClick={handleAppClick} />

      <MobileDock onAppClick={handleAppClick} />

      <MobileFullScreenModal 
        isOpen={!!activeApp} 
        onClose={closeApp}
        title={getTitle()}
      >
        {renderAppContent()}
      </MobileFullScreenModal>
    </div>
  );
};
