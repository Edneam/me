import { useMemo, useState, useRef, useEffect } from "react";
import { Folder, FileText, User, Github, Linkedin, Globe, Trash2, GraduationCap, X, Compass, Star, Settings, ArrowLeft, Music, Loader2 } from "lucide-react";
import { DesktopIcon } from "@/components/desktop/DesktopIcon";
import { FinderWindow } from "@/components/desktop/FinderWindow";
import { Dock } from "@/components/desktop/Dock";
import { StickyNote } from "@/components/desktop/StickyNote";
import LetterGlitch from "@/components/LetterGlitch";
import { TopBar } from "@/components/desktop/TopBar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { InteractiveText } from "@/components/desktop/InteractiveText";
import { Rnd } from "react-rnd";
import { SkillsView } from "@/components/views/SkillsView";
import { SocialsView } from "@/components/views/SocialsView";
import { AboutView } from "@/components/views/AboutView";
import { Spotlight } from "@/components/desktop/Spotlight";
import { NewsWidget } from "@/components/desktop/NewsWidget";
import { AnimeQuotesWidget } from "@/components/desktop/AnimeQuotesWidget";
import { Tour } from "@/components/desktop/Tour";
import { startTour, resetTour } from "@/hooks/useTour";
import { projectsData, certificationsData, skillsData } from "@/config/content";
import { EDUCATION, PROFILE } from "@/config/profile";

const STICKY_NOTE_RECT = { x: 40, y: 50, width: 320, height: 240 };
const ICON_SIZE = { width: 100, height: 110 };
const TOP_BAR_HEIGHT = 40;
const DOCK_HEIGHT = 100;
const SPOTIFY_WINDOW_SIZE = { width: 500, height: 300 };
const CENTRAL_TEXT_WIDTH = 600;
const CENTRAL_TEXT_HEIGHT = 250;

type Rect = { x: number; y: number; width: number; height: number };
type Position = { x: number; y: number };

const checkCollision = (rect1: Rect, rect2: Rect) => {
  const padding = 15;
  return rect1.x < rect2.x + rect2.width + padding && rect1.x + rect1.width + padding > rect2.x && rect1.y < rect2.y + rect2.height + padding && rect1.y + rect1.height + padding > rect2.y;
};

export const DesktopLayout = () => {
  type AppId = "about" | "projects" | "certs" | "skills" | "education" | "resume" | "socials" | "contact";
  type WindowId = "finder" | "spotify" | "aboutText" | "image1" | "image2" | "readme" | "news";
  type OpenableId = AppId | WindowId | 'about-splash';

  // State moved from Index.tsx
  const [hasAnimatedIn, setHasAnimatedIn] = useState(false);
  const [openWindows, setOpenWindows] = useState<Record<WindowId, boolean>>({ finder: false, spotify: false, aboutText: false, image1: false, image2: false, readme: false, news: false });
  const [activeView, setActiveView] = useState<AppId>('about');
  const [zOrder, setZOrder] = useState<WindowId[]>([]);
  const [spotifyPosition, setSpotifyPosition] = useState<Position>({ x: 100, y: 100 });
  const [spotifySrc, setSpotifySrc] = useState("https://open.spotify.com/embed/playlist/6hmFt2RtyzqWDponhjHOI7?utm_source=generator&theme=0");
  const [drilledDownProjectId, setDrilledDownProjectId] = useState<string | null>(null);
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [isSpotifyLoading, setIsSpotifyLoading] = useState(false);
  const [readmeContent, setReadmeContent] = useState<{ title: string; description: string } | null>(null);

  const aboutTextRef = useRef<Rnd | null>(null);
  const image1Ref = useRef<Rnd | null>(null);
  const image2Ref = useRef<Rnd | null>(null);
  const finderRef = useRef<Rnd | null>(null);
  const spotifyRef = useRef<Rnd | null>(null);
  const readmeRef = useRef<Rnd | null>(null);
  const dockRef = useRef<HTMLDivElement | null>(null);

  const onOpen = (id: OpenableId, event?: React.MouseEvent<HTMLButtonElement>) => {
    if (id === 'about-splash') {
      setSpotifySrc("https://open.spotify.com/embed/track/7CyPwkp0oE8Ro9Dd5CUDjW?utm_source=generator&theme=0");
      setIsSpotifyLoading(true);
      setSpotifyPosition({ x: (window.innerWidth / 2) - 160, y: (window.innerHeight / 2) + 100 });
      setOpenWindows(prev => ({ ...prev, aboutText: true, image1: true, image2: true, spotify: true }));
      onFocus('aboutText');
      onFocus('image1');
      onFocus('image2');
      onFocus('spotify');
    } else if (id === 'news') {
      setOpenWindows(prev => ({ ...prev, news: true }));
      onFocus('news');
    } else if (id === 'spotify') {
      if (event) {
        const rect = event.currentTarget.getBoundingClientRect();
        setSpotifyPosition({ x: rect.left + rect.width / 2 - SPOTIFY_WINDOW_SIZE.width / 2, y: rect.top - SPOTIFY_WINDOW_SIZE.height + 130 });
      } else {
        const x = (window.innerWidth - SPOTIFY_WINDOW_SIZE.width) / 2;
        const y = (window.innerHeight - SPOTIFY_WINDOW_SIZE.height) / 2;
        setSpotifyPosition({ x, y });
      }
      setSpotifySrc("https://open.spotify.com/embed/playlist/6hmFt2RtyzqWDponhjHOI7?utm_source=generator&theme=0");
      setIsSpotifyLoading(true);
      setOpenWindows(prev => ({ ...prev, spotify: true }));
      onFocus('spotify');
    } else {
      setActiveView(id as AppId);
      setOpenWindows(prev => ({ ...prev, finder: true }));
      onFocus('finder');
    }
  };

  const onClose = (id: WindowId) => {
    if (id === 'aboutText' || id === 'image1' || id === 'image2') {
      setOpenWindows(prev => ({ ...prev, aboutText: false, image1: false, image2: false, spotify: false }));
      setZOrder(prev => prev.filter(w => !['aboutText', 'image1', 'image2', 'spotify'].includes(w)));
    } else if (id === 'readme') {
      setOpenWindows(prev => ({ ...prev, [id]: false }));
      setZOrder(prev => prev.filter(w => w !== id));
      setReadmeContent(null);
    } else {
      setOpenWindows(prev => ({ ...prev, [id]: false }));
      setZOrder(prev => prev.filter(w => w !== id));
    }
  };

  const onFocus = (id: WindowId) => setZOrder(prev => [...prev.filter(w => w !== id), id]);
  const zIndexFor = (id: WindowId) => 20 + zOrder.indexOf(id);

  // UseEffects copied from Index.tsx
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setSpotlightOpen((open) => !open)
      }
      if (e.key === "Escape") {
        if (spotlightOpen) {
          setSpotlightOpen(false);
          return;
        }
        if (zOrder.length > 0) {
          const topWindow = zOrder[zOrder.length - 1];
          onClose(topWindow);
        }
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [spotlightOpen, zOrder])

  useEffect(() => {
    if (activeView !== 'projects') {
      setDrilledDownProjectId(null);
    }
  }, [activeView]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      if (dockRef.current?.contains(target)) {
        return;
      }

      if (openWindows.aboutText) {
        const aboutNodes = [
          aboutTextRef.current?.resizableElement?.current,
          image1Ref.current?.resizableElement?.current,
          image2Ref.current?.resizableElement?.current,
          spotifyRef.current?.resizableElement?.current,
        ];
        const isClickInsideAbout = aboutNodes.some(node => node && node.contains(target));
        if (!isClickInsideAbout) {
          onClose('aboutText');
        }
        return;
      }

      if (openWindows.spotify) {
        const spotifyNode = spotifyRef.current?.resizableElement?.current;
        if (spotifyNode && !spotifyNode.contains(target)) {
          onClose('spotify');
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [openWindows]);

  const desktopIcons = useMemo(() => {
    const iconData = [
      { id: "about" as AppId, label: "About Me", imgSrc: "/lovable-uploads/9859c055-06d2-4bb2-941b-8394087f1d3b.png" },
      { id: "projects" as AppId, label: "Projects", imgSrc: "/lovable-uploads/9859c055-06d2-4bb2-941b-8394087f1d3b.png" },
      { id: "certs" as AppId, label: "Certifications", imgSrc: "/lovable-uploads/9859c055-06d2-4bb2-941b-8394087f1d3b.png" },
      { id: "skills" as AppId, label: "Skills", imgSrc: "/lovable-uploads/9859c055-06d2-4bb2-941b-8394087f1d3b.png" },
      { id: "education" as AppId, label: "Education", imgSrc: "/lovable-uploads/9859c055-06d2-4bb2-941b-8394087f1d3b.png" },
      { id: "resume" as AppId, label: "Chethas-dileep.pdf", imgSrc: "/pdf.ico" },
      { id: "socials" as AppId, label: "Socials", imgSrc: "/lovable-uploads/9859c055-06d2-4bb2-941b-8394087f1d3b.png" },
    ];

    const gridStartX = 40;
    const gridStartY = 520;
    const gridSpacingX = 120;
    const gridSpacingY = 120;
    const iconsPerRow = 4;

    return iconData.map((icon, index) => {
      const row = Math.floor(index / iconsPerRow);
      const col = index % iconsPerRow;
      const pos = {
        x: gridStartX + (col * gridSpacingX),
        y: gridStartY + (row * gridSpacingY)
      };
      return { ...icon, pos };
    });
  }, []);

  const sidebarItems: { id: AppId; name: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'about', name: 'About Me', icon: User },
    { id: 'projects', name: 'Projects', icon: Folder },
    { id: 'certs', name: 'Certifications', icon: Star },
    { id: 'skills', name: 'Skills', icon: Settings },
    { id: 'education', name: 'Education', icon: GraduationCap },
    { id: 'resume', name: 'Resume', icon: FileText },
    { id: 'socials', name: 'Socials', icon: Globe },
  ];

  const spotlightCommands = [
    ...sidebarItems.map(item => ({
      id: item.id,
      name: item.name,
      action: () => onOpen(item.id as AppId),
    })),
    {
      id: 'spotify',
      name: 'Open Spotify',
      action: () => onOpen('spotify'),
    },
    ...projectsData.map(p => ({
      id: `proj-${p.id}`,
      name: `Open ${p.name} on GitHub`,
      action: () => {
        const site = p.files.find(f => f.type === 'site');
        if (site) window.open(site.name, '_blank', 'noreferrer');
      },
    })),
    {
      id: 'copy-email',
      name: 'Copy email address',
      action: () => {
        navigator.clipboard?.writeText(PROFILE.email);
      },
    },
    {
      id: 'open-github',
      name: 'Open GitHub profile',
      action: () => window.open(PROFILE.github.url, '_blank', 'noreferrer'),
    },
    {
      id: 'open-linkedin',
      name: 'Open LinkedIn',
      action: () => window.open(PROFILE.linkedin.url, '_blank', 'noreferrer'),
    },
    {
      id: 'download-resume',
      name: 'Download Resume',
      action: () => window.open(PROFILE.resumePath, '_blank', 'noreferrer'),
    },
    {
      id: 'show-tour',
      name: 'Show tour',
      action: () => startTour(),
    },
    {
      id: 'reset-tour',
      name: 'Reset tour state',
      action: () => resetTour(),
    },
  ];

  const randomDockItems: { id: string; label: string; imgSrc: string; onClick: () => void }[] = [];

  return (
    <div
      className={cn(
        "min-h-screen relative overflow-hidden bg-cover bg-center",
        !hasAnimatedIn && "animate-zoom-in"
      )}
      onAnimationEnd={() => {
        if (!hasAnimatedIn) {
          setHasAnimatedIn(true);
        }
      }}
      style={{ backgroundImage: "url(/wallpaper.webp)" }}
    >
      <TopBar onOpen={(id: AppId | WindowId) => onOpen(id)} />
      <h1 className="sr-only">Interactive Mac Desktop Portfolio</h1>
      <div className="fixed inset-0 z-0 bg-black">
        <LetterGlitch
          glitchSpeed={50}
          centerVignette={true}
          outerVignette={false}
          smooth={true}
        />
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 flex flex-col items-center">
        <InteractiveText text="welcome to my" className="text-2xl text-foreground select-none mb-4" />
        <InteractiveText text="portfolio." className="text-9xl font-serif italic text-foreground select-none" />
      </div>
      <div className="relative h-screen w-full">
        {desktopIcons.map((it) => <DesktopIcon key={it.id} id={it.id} label={it.label} imgSrc={it.imgSrc} defaultPosition={it.pos} dataTour={it.id === 'about' ? 'about-icon' : undefined} onOpen={() => onOpen(it.id === 'about' ? 'about-splash' : it.id)} />)}
        <StickyNote />
        <NewsWidget />
        <AnimeQuotesWidget />

        {openWindows.finder && (
          <FinderWindow ref={finderRef} id="finder" onClose={() => onClose('finder')} onFocus={() => onFocus('finder')} zIndex={zIndexFor("finder")} contentClassName="p-0" defaultSize={{ width: 800, height: 520 }}>
            <div className="flex h-full">
              <aside className="w-48 bg-black/10 p-2 border-r border-white/10 flex-shrink-0">
                <h2 className="px-2 pt-2 pb-3 text-xs font-semibold text-muted-foreground">Favorites</h2>
                <nav className="flex flex-col gap-1">
                  {sidebarItems.map(item => (
                    <button
                      key={item.id}
                      onClick={() => setActiveView(item.id)}
                      className={cn(
                        "w-full text-left flex items-center gap-2 px-2 py-1.5 rounded-md text-sm transition-colors",
                        activeView === item.id
                          ? "bg-blue-600 text-white"
                          : "hover:bg-white/10 text-muted-foreground hover:text-foreground"
                      )}
                    >
                      <item.icon className="h-4 w-4" />
                      <span>{item.name}</span>
                    </button>
                  ))}
                </nav>
              </aside>
              <div className="flex-1 overflow-y-auto">
                {activeView === 'about' && <AboutView onNavigate={(view) => setActiveView(view as 'about' | 'projects' | 'skills' | 'education' | 'contact')} />}
                {activeView === 'education' && (
                  <div className="p-6">
                    <section className="space-y-6">
                      {EDUCATION.map((edu) => (
                        <div key={edu.degree} className="relative pl-6">
                          <span className="absolute left-0 top-1.5 h-3 w-3 rounded-full bg-[hsl(var(--accent))]" />
                          <h3>{edu.degree}{'grade' in edu && edu.grade ? ` (${edu.grade.replace('SCORE: ', '')} in Computer Science)` : ''}</h3>
                          <p className="text-sm text-muted-foreground">{edu.school}, {edu.location} • {edu.date} · {edu.status === 'COMPLETED' ? 'Completed' : 'In progress'}</p>
                        </div>
                      ))}
                    </section>
                  </div>
                )}
                {activeView === 'resume' && <div className="h-full w-full p-1"><iframe title="Resume" src="/Chethas-dileep.pdf" className="w-full h-full rounded-md" /></div>}
                {activeView === 'projects' && (
                  <section className="h-full overflow-y-auto">
                    {!drilledDownProjectId ? (
                      <div className="p-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
                        {projectsData.map(p => (
                          <button
                            key={p.id}
                            onClick={() => setDrilledDownProjectId(p.id)}
                            className="text-center group space-y-2 flex flex-col items-center"
                            aria-label={`Open project ${p.name}`}
                          >
                            <div className="w-20 h-16 flex items-center justify-center">
                              <img
                                src="/lovable-uploads/9859c055-06d2-4bb2-941b-8394087f1d3b.png"
                                alt="folder icon"
                                className="h-12 w-12 object-contain group-hover:scale-105 transition-transform"
                              />
                            </div>
                            <span className="text-sm text-foreground rounded px-2 py-0.5 bg-transparent group-hover:bg-[hsl(var(--selection))] group-hover:text-[hsl(var(--selection-foreground))] transition-colors">
                              {p.name}
                            </span>
                          </button>
                        ))}
                      </div>
                    ) : (() => {
                      const project = projectsData.find(p => p.id === drilledDownProjectId);
                      if (!project) return null;
                      return (
                        <div className="h-full flex flex-col">
                          <div className="px-4 py-2 border-b border-border flex items-center gap-2 shrink-0">
                            <Button variant="ghost" size="icon" onClick={() => setDrilledDownProjectId(null)} aria-label="Go back to projects">
                              <ArrowLeft className="h-4 w-4" />
                            </Button>
                            <div>
                              <h3 className="font-semibold">{project.title}</h3>
                            </div>
                          </div>
                          <div className="p-6 grid grid-cols-2 gap-8 place-items-center content-start flex-1 overflow-y-auto">
                            {project.files.map(f => (
                              <button
                                key={f.name}
                                className="text-center group space-y-2"
                                onClick={() => {
                                  if (f.type === 'file') {
                                    setReadmeContent({ title: project.title, description: project.description });
                                    setOpenWindows(prev => ({ ...prev, readme: true }));
                                    onFocus('readme');
                                  } else if (f.type === 'site') {
                                    window.open(f.name, '_blank', 'noreferrer');
                                  }
                                }}
                              >
                                <div className="w-24 h-20 flex items-center justify-center">
                                  {f.type === 'site' ? <img src="/site.png" alt="site icon" className="h-12 w-12 object-contain" /> : <img src="/file.png" alt="file icon" className="h-12 w-12 object-contain" />}
                                </div>
                                <span className="text-sm text-foreground">{f.type === 'site' ? 'View on GitHub' : f.name}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    })()}
                  </section>
                )}
                {activeView === 'certs' && (
                  <div className="p-6 h-full overflow-y-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {certificationsData.map((cert, index) => (
                        <div key={index} className="group rounded-lg overflow-hidden border border-white/10 transition-transform duration-300 hover:scale-105 hover:shadow-xl hover:border-white/20">
                          <div className="aspect-video bg-black/10 flex items-center justify-center">
                            <img
                              src={cert.imgSrc}
                              alt={`${cert.title} preview`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="p-4">
                            <h3 className="font-semibold text-base">{cert.title}</h3>
                            <p className="text-sm text-muted-foreground">{cert.date}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {activeView === 'skills' && <SkillsView skills={skillsData} />}
                {activeView === 'socials' && <SocialsView />}
              </div>
            </div>
          </FinderWindow>
        )}

        {openWindows.aboutText && (
          <FinderWindow
            ref={aboutTextRef}
            id="aboutText"
            onClose={() => onClose('aboutText')}
            onFocus={() => onFocus('aboutText')}
            zIndex={zIndexFor('aboutText')}
            defaultSize={{ width: 500, height: 300 }}
            defaultPosition={{ x: (window.innerWidth / 2) - 450, y: (window.innerHeight / 2) - 150 }}
          >
            <div className="p-6">
              <article className="prose prose-invert max-w-none">
                <h2>Hello! 👋</h2>
                <p>I'm Chethas Dileep—a cybersecurity professional who believes the best defense is understanding how attacks work. From crafting custom pentesting tools to analyzing real-world vulnerabilities, I thrive on the challenge of outsmarting threats. With certifications in Google Cybersecurity and hands-on experience in network security, I bridge the gap between technical expertise and clear communication. My goal? Help organizations stay one step ahead of cyber threats.</p>
              </article>
            </div>
          </FinderWindow>
        )}

        {openWindows.image1 && (
          <FinderWindow
            ref={image1Ref}
            id="image1"
            onClose={() => onClose('image1')}
            onFocus={() => onFocus('image1')}
            zIndex={zIndexFor('image1')}
            defaultSize={{ width: 350, height: 250 }}
            defaultPosition={{ x: (window.innerWidth / 2) + 60, y: (window.innerHeight / 2) - 200 }}
            contentClassName="p-0"
          >
            <img src="/img1.webp" alt="Image 1" className="w-full h-full object-cover" />
          </FinderWindow>
        )}

        {openWindows.image2 && (
          <FinderWindow
            ref={image2Ref}
            id="image2"
            onClose={() => onClose('image2')}
            onFocus={() => onFocus('image2')}
            zIndex={zIndexFor('image2')}
            defaultSize={{ width: 350, height: 400 }}
            defaultPosition={{ x: (window.innerWidth / 2) + 120, y: (window.innerHeight / 2) + 20 }}
            contentClassName="p-0"
          >
            <img src="/img2.webp" alt="Image 2" className="w-full h-full object-cover" />
          </FinderWindow>
        )}

        {openWindows.spotify && (
          <Rnd
            ref={spotifyRef}
            position={spotifyPosition}
            onDragStop={(e, d) => setSpotifyPosition({ x: d.x, y: d.y })}
            size={{ width: SPOTIFY_WINDOW_SIZE.width, height: SPOTIFY_WINDOW_SIZE.height }}
            minWidth={500}
            minHeight={300}
            bounds="parent"
            style={{ zIndex: zIndexFor("spotify") }}
            onMouseDown={() => onFocus("spotify")}
            className="rounded-lg overflow-hidden shadow-xl bg-[#121212]"
          >
            {isSpotifyLoading && (
              <div className="absolute inset-0 flex items-center justify-center">
                <Loader2 className="h-8 w-8 text-white animate-spin" />
              </div>
            )}
            <iframe
              title="Spotify"
              src={spotifySrc}
              width="100%"
              height="100%"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className={cn("block transition-opacity duration-300", isSpotifyLoading ? "opacity-0" : "opacity-100")}
              onLoad={() => setIsSpotifyLoading(false)}
            ></iframe>
          </Rnd>
        )}

        {openWindows.readme && readmeContent && (
          <FinderWindow
            ref={readmeRef}
            id="readme"
            onClose={() => onClose('readme')}
            onFocus={() => onFocus('readme')}
            zIndex={zIndexFor('readme')}
            defaultSize={{ width: 500, height: 300 }}
          >
            <div className="p-6">
              <article className="prose prose-invert max-w-none">
                <h2>{readmeContent.title}</h2>
                <p>{readmeContent.description}</p>
              </article>
            </div>
          </FinderWindow>
        )}

        <Dock ref={dockRef} items={[
          { id: "about", label: "About", imgSrc: "/about.ico", onClick: (id) => onOpen(id as AppId) },
          { id: "projects", label: "Projects", imgSrc: "/lovable-uploads/9859c055-06d2-4bb2-941b-8394087f1d3b.png", onClick: (id) => onOpen(id as AppId) },
          { id: "certs", label: "Certs", imgSrc: "/certs.png", onClick: (id) => onOpen(id as AppId) },
          { id: "skills", label: "Skills", imgSrc: "/settings.png", onClick: (id) => onOpen(id as AppId) },
          { id: "education", label: "Education", imgSrc: "/edu.png", onClick: (id) => onOpen(id as AppId) },
          { id: "resume", label: "Resume", imgSrc: "/pdf.ico", onClick: (id) => onOpen(id as AppId) },
          { id: "socials", label: "Socials", imgSrc: "/socials.png", onClick: (id) => onOpen(id as AppId) },
          { id: "spotify", label: "Spotify", imgSrc: "/spot.ico", onClick: (id, e) => onOpen(id as WindowId, e) },
          ...randomDockItems,
        ]} />

        <div data-tour="spotlight-hint" className="absolute bottom-28 left-1/2 -translate-x-1/2 text-xs text-muted-foreground/80 pointer-events-none">
          Press <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
            <span className="text-xs">⌘</span>K
          </kbd> to search
        </div>
      </div>

      <Spotlight open={spotlightOpen} onOpenChange={setSpotlightOpen} commands={spotlightCommands} />
      <Tour />
    </div>
  );
};
