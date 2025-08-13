import { useMemo, useState, useRef, useEffect } from "react";
import { Folder, FileText, User, Github, Linkedin, Globe, Trash2, GraduationCap, X, Compass } from "lucide-react";
import { DesktopIcon } from "@/components/desktop/DesktopIcon";
import { FinderWindow } from "@/components/desktop/FinderWindow";
import { Dock } from "@/components/desktop/Dock";
import { StickyNote } from "@/components/desktop/StickyNote";
import { ParticleBackground } from "@/components/desktop/ParticleBackground";
import { TopBar } from "@/components/desktop/TopBar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { InteractiveText } from "@/components/desktop/InteractiveText";
import { Rnd } from "react-rnd";

const projectsData = [
  {
    id: 'project-01',
    name: 'Project 01',
    title: 'AbsolutMess',
    description: 'Visual Design & UI',
    files: [
      { name: 'TL;DR.txt', type: 'file' },
      { name: 'absolutmess.com', type: 'site' },
    ],
  },
  {
    id: 'project-02',
    name: 'Project 02',
    title: 'E-commerce Platform',
    description: 'Full-Stack Development',
    files: [
      { name: 'summary.txt', type: 'file' },
      { name: 'live-demo.com', type: 'site' },
    ],
  },
  {
    id: 'project-03',
    name: 'Project 03',
    title: 'Portfolio Website',
    description: 'React & Tailwind CSS',
    files: [
      { name: 'README.md', type: 'file' },
      { name: 'github.com/repo', type: 'site' },
    ],
  },
  {
    id: 'project-04',
    name: 'Project 04',
    title: 'Mobile App Concept',
    description: 'Figma & Prototyping',
    files: [
      { name: 'notes.txt', type: 'file' },
      { name: 'figma-prototype', type: 'site' },
    ],
  },
];

const STICKY_NOTE_RECT = { x: 40, y: 50, width: 320, height: 240 };
const ICON_SIZE = { width: 100, height: 110 };
const TOP_BAR_HEIGHT = 40;
const DOCK_HEIGHT = 100;
const SPOTIFY_WINDOW_SIZE = { width: 320, height: 300 };

// Define a rectangle for the central text area to avoid icon overlap
const CENTRAL_TEXT_WIDTH = 600;
const CENTRAL_TEXT_HEIGHT = 250;

type Rect = { x: number; y: number; width: number; height: number };
type Position = { x: number; y: number };

const checkCollision = (rect1: Rect, rect2: Rect) => {
  const padding = 15;
  return (
    rect1.x < rect2.x + rect2.width + padding &&
    rect1.x + rect1.width + padding > rect2.x &&
    rect1.y < rect2.y + rect2.height + padding &&
    rect1.y + rect1.height + padding > rect2.y
  );
};

const generateRandomPosition = (existingPositions: Position[]): Position => {
  let pos: Position;
  let collision: boolean;
  const screenWidth = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const screenHeight = typeof window !== 'undefined' ? window.innerHeight : 800;
  let attempts = 0;

  // Define the central "no-go" zone for icons, calculated dynamically
  const centralTextRect = {
    width: CENTRAL_TEXT_WIDTH,
    height: CENTRAL_TEXT_HEIGHT,
    x: (screenWidth / 2) - (CENTRAL_TEXT_WIDTH / 2),
    y: (screenHeight / 2) - (CENTRAL_TEXT_HEIGHT / 2),
  };

  do {
    const x = Math.random() * (screenWidth - ICON_SIZE.width);
    const y = TOP_BAR_HEIGHT + Math.random() * (screenHeight - ICON_SIZE.height - TOP_BAR_HEIGHT - DOCK_HEIGHT);
    pos = { x: Math.round(x), y: Math.round(y) };

    const newIconRect = { ...pos, ...ICON_SIZE };
    
    // Check for collision with sticky note AND the central text area
    collision = checkCollision(newIconRect, STICKY_NOTE_RECT) || checkCollision(newIconRect, centralTextRect);

    if (!collision) {
      for (const existingPos of existingPositions) {
        if (checkCollision(newIconRect, { ...existingPos, ...ICON_SIZE })) {
          collision = true;
          break;
        }
      }
    }
    attempts++;
  } while (collision && attempts < 100);

  return pos;
};

const Index = () => {
  type AppId = "about" | "projects" | "certs" | "skills" | "education" | "resume" | "socials" | "spotify";
  type AboutView = 'about' | 'education' | 'resume';

  const [open, setOpen] = useState<Record<AppId, boolean>>({
    about: false,
    projects: false,
    certs: false,
    skills: false,
    education: false,
    resume: false,
    socials: false,
    spotify: false,
  });

  const [zOrder, setZOrder] = useState<AppId[]>([]);
  const [aboutView, setAboutView] = useState<AboutView>('about');
  const [spotifyPosition, setSpotifyPosition] = useState<Position>();

  const spotifyRef = useRef<Rnd | null>(null);
  const dockRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open.spotify) return;

    const handleClickOutside = (event: MouseEvent) => {
      const spotifyNode = spotifyRef.current?.resizableElement?.current;
      const dockNode = dockRef.current;

      if (dockNode && dockNode.contains(event.target as Node)) {
        return;
      }

      if (spotifyNode && !spotifyNode.contains(event.target as Node)) {
        onClose('spotify');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open.spotify]);

  const onOpen = (id: AppId, event?: React.MouseEvent<HTMLButtonElement>) => {
    if (id === 'about') {
      setAboutView('about');
    }

    if (id === 'spotify' && event) {
      const rect = event.currentTarget.getBoundingClientRect();
      const x = rect.left + rect.width / 2 - SPOTIFY_WINDOW_SIZE.width / 2;
      const y = rect.top - SPOTIFY_WINDOW_SIZE.height + 130;
      setSpotifyPosition({ x, y });
    }

    setOpen((prev) => ({ ...prev, [id]: true }));
    setZOrder((prev) => [...prev.filter((w) => w !== id), id]);
  };

  const onClose = (id: string) => {
    const appId = id as AppId;
    setOpen((prev) => ({ ...prev, [appId]: false }));
    setZOrder((prev) => prev.filter((w) => w !== appId));
  };

  const onFocus = (id: string) => setZOrder((prev) => [...prev.filter((w) => w !== id), id as AppId]);

  const zIndexFor = (id: AppId) => 20 + zOrder.indexOf(id);

  const viewTitles: Record<AboutView, string> = {
    about: 'About Me',
    education: 'Education',
    resume: 'Resume.pdf',
  };

  const icons = useMemo(() => {
    const iconData = [
      { id: "about" as AppId, label: "About Me", imgSrc: "/lovable-uploads/9859c055-06d2-4bb2-941b-8394087f1d3b.png" },
      { id: "projects" as AppId, label: "Projects", imgSrc: "/lovable-uploads/9859c055-06d2-4bb2-941b-8394087f1d3b.png" },
      { id: "certs" as AppId, label: "Certifications", imgSrc: "/lovable-uploads/9859c055-06d2-4bb2-941b-8394087f1d3b.png" },
      { id: "skills" as AppId, label: "Skills", imgSrc: "/lovable-uploads/9859c055-06d2-4bb2-941b-8394087f1d3b.png" },
      { id: "education" as AppId, label: "Education", imgSrc: "/lovable-uploads/9859c055-06d2-4bb2-941b-8394087f1d3b.png" },
      { id: "resume" as AppId, label: "Resume.pdf", imgSrc: "/pdf.ico" },
      { id: "socials" as AppId, label: "Socials", imgSrc: "/lovable-uploads/9859c055-06d2-4bb2-941b-8394087f1d3b.png" },
    ];

    const positions: Position[] = [];
    return iconData.map(icon => {
      const pos = generateRandomPosition(positions);
      positions.push(pos);
      return { ...icon, pos };
    });
  }, []);

  const sidebarFavorites: { name: string; icon: any; id: AppId | 'trash' }[] = [
    { name: 'About Me', icon: User, id: 'about' },
    { name: 'Education', icon: GraduationCap, id: 'education' },
    { name: 'Resume', icon: FileText, id: 'resume' },
    { name: 'Trash', icon: Trash2, id: 'trash' },
  ];
  
  const [activeProjectId, setActiveProjectId] = useState(projectsData[0].id);
  const activeProject = useMemo(() => 
    projectsData.find(p => p.id === activeProjectId) || projectsData[0],
    [activeProjectId]
  );

  const randomDockItems = useMemo(() => {
    const allRandomImages = [
      { id: 'rand1', label: 'App 1', imgSrc: '/random/YtLyrfz2kFN2QhkzBWG6TrATw.png' },
      { id: 'rand2', label: 'App 2', imgSrc: '/random/VeljykK560qBRDkQkYyhx8ChI.png' },
      { id: 'rand3', label: 'App 3', imgSrc: '/random/1pORyCnfgAxpXWyCa1l7s8IJeK0.png' },
      { id: 'rand4', label: 'App 4', imgSrc: '/random/pjjxP6KY1Ttnqhuqt9oF3QBfmE.png' },
      { id: 'rand5', label: 'App 5', imgSrc: '/random/CwKoPLck9kD8CifRkrpug3socM.png' },
      { id: 'rand6', label: 'App 6', imgSrc: '/random/mjYHu1WKSujuvzAuskfVJSx2w.png' },
      { id: 'rand7', label: 'App 7', imgSrc: '/random/gi6dMq8dbjba0LyjZSuySu4X6zg.png' },
      { id: 'rand8', label: 'App 8', imgSrc: '/random/ogWIDEJmWxA8SVRZpEe7gk35FcM.png' },
      { id: 'rand9', label: 'App 9', imgSrc: '/random/qQISGOSSnz748TdrZn91l44R5u0.png' },
      { id: 'rand10', label: 'App 10', imgSrc: '/random/y6Unx5f6vZ4SwFJ4bnDpnejmKM.png' },
      { id: 'rand11', label: 'App 11', imgSrc: '/random/xxKf6tPzYecSWOavDJjUB0MtXw.png' }
    ];

    const shuffled = allRandomImages.sort(() => 0.5 - Math.random());
    
    return shuffled.slice(0, 4).map(item => ({
      ...item,
      onClick: () => { console.log(`${item.label} clicked`) }
    }));
  }, []);

  return (
    <div
      className="min-h-screen relative overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: "url(/wallpaper.png)" }}
    >
      <TopBar onOpen={(id) => onOpen(id as any)} />
      <h1 className="sr-only">Interactive Mac Desktop Portfolio</h1>
      <ParticleBackground />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center z-0">
        <InteractiveText 
            text="welcome to my" 
            className="text-2xl text-foreground select-none mb-4"
        />
        <InteractiveText 
            text="portfolio." 
            className="text-9xl font-serif italic text-foreground select-none"
        />
      </div>

      <div className="relative h-screen w-full">
        {icons.map((it) => (
          <DesktopIcon key={it.id} id={it.id} label={it.label} imgSrc={it.imgSrc} defaultPosition={it.pos} onOpen={() => onOpen(it.id as AppId)} />
        ))}

        <StickyNote />

        {open.about && (
          <FinderWindow
            id="about"
            title={viewTitles[aboutView]}
            onClose={onClose}
            onFocus={onFocus}
            zIndex={zIndexFor("about")}
            contentClassName="p-0"
            defaultSize={{ width: 800, height: 520 }}
          >
            <section className="flex h-full">
              <aside className="w-56 bg-secondary/20 border-r border-border p-2 rounded-bl-md hidden sm:block">
                <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2 px-2">Favorites</div>
                <ul className="space-y-1">
                  {sidebarFavorites.map((item) => (
                    <li 
                      key={item.name}
                      onClick={() => { if (item.id !== 'trash') { setAboutView(item.id as AboutView) } }}
                      className={cn(
                        "flex items-center gap-2 px-2 py-1 rounded text-foreground/90 hover:bg-secondary/60 cursor-pointer",
                        aboutView === item.id && "bg-secondary font-semibold"
                      )}
                    >
                      <item.icon className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">{item.name}</span>
                    </li>
                  ))}
                </ul>
              </aside>
              <div className="flex-1 bg-card">
                {aboutView === 'about' && (
                  <div className="p-6">
                    <article className="prose prose-invert max-w-none">
                      <h2 className="text-xl font-semibold">Hello! 👋</h2>
                      <p>
                        I'm a multidisciplinary creator who loves building delightful digital experiences. This portfolio mimics a macOS desktop—drag icons, open windows, and explore.
                      </p>
                      <p>
                        I focus on clean interfaces, smooth motion, and a premium feel. Have a look around and reach out if you'd like to collaborate.
                      </p>
                    </article>
                  </div>
                )}
                {aboutView === 'education' && (
                  <div className="p-4">
                    <section className="space-y-6">
                      <div className="relative pl-6">
                        <span className="absolute left-0 top-1.5 h-3 w-3 rounded-full bg-[hsl(var(--accent))]" />
                        <h3 className="font-semibold">M.S. in Design</h3>
                        <p className="text-sm text-muted-foreground">University Name • 2022 – 2024</p>
                      </div>
                      <div className="relative pl-6">
                        <span className="absolute left-0 top-1.5 h-3 w-3 rounded-full bg-[hsl(var(--accent))]" />
                        <h3 className="font-semibold">B.S. in Computer Science</h3>
                        <p className="text-sm text-muted-foreground">University Name • 2018 – 2022</p>
                      </div>
                    </section>
                  </div>
                )}
                {aboutView === 'resume' && (
                  <div className="h-full w-full p-1">
                    <iframe title="Resume" src="/resume.pdf" className="w-full h-full rounded-md" />
                  </div>
                )}
              </div>
            </section>
          </FinderWindow>
        )}

        {open.projects && (
          <FinderWindow
            id="projects"
            title="Projects"
            onClose={onClose}
            onFocus={onFocus}
            zIndex={zIndexFor("projects")}
            contentClassName="p-0"
          >
            <section className="flex h-full">
              <aside className="w-56 bg-secondary/20 border-r border-border p-2 rounded-bl-md hidden sm:block">
                <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2 px-2">Favorites</div>
                <ul className="space-y-1">
                  {sidebarFavorites.map((item) => (
                    <li 
                      key={item.name}
                      onClick={() => { if (item.id !== 'trash') { onOpen(item.id as AppId) } }}
                      className="flex items-center gap-2 px-2 py-1 rounded text-foreground/90 hover:bg-secondary/60 cursor-pointer"
                    >
                      <item.icon className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">{item.name}</span>
                    </li>
                  ))}
                </ul>
                <div className="text-xs uppercase tracking-wider text-muted-foreground mt-4 mb-2 px-2">Projects</div>
                <ul className="space-y-1">
                  {projectsData.map((project) => (
                    <li
                      key={project.id}
                      onClick={() => setActiveProjectId(project.id)}
                      className={cn(
                        "flex items-center gap-2 px-2 py-1 rounded text-foreground cursor-pointer",
                        activeProjectId === project.id ? 'bg-secondary font-semibold' : 'hover:bg-secondary/60 font-medium'
                      )}
                    >
                      <Folder className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{project.name}</span>
                    </li>
                  ))}
                </ul>
              </aside>
              <div className="flex-1">
                <div className="px-6 py-4 border-b border-border">
                  <h3 className="text-xl font-semibold text-foreground">{activeProject.title} ({activeProject.name})</h3>
                  <p className="text-sm text-muted-foreground">{activeProject.description}</p>
                </div>
                <div className="p-6 grid grid-cols-2 gap-8 place-items-center content-start">
                  {activeProject.files.map((file) => {
                    return (
                      <button key={file.name} className="text-center group space-y-2">
                        <div className="w-24 h-20 flex items-center justify-center">
                          {file.type === 'site' ? (
                            <Compass className="h-12 w-12 text-blue-500" />
                          ) : (
                            <img src="/file.png" alt="file icon" className="h-12 w-12 object-contain" />
                          )}
                        </div>
                        <span className="text-sm text-foreground">{file.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>
          </FinderWindow>
        )}

        {open.certs && (
          <FinderWindow id="certs" title="Certifications" onClose={onClose} onFocus={onFocus} zIndex={zIndexFor("certs")}>
            <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1,2,3].map((i) => (
                <div key={i} className="glass-panel rounded-lg p-3 flex flex-col gap-3">
                  <img src="/placeholder.svg" alt={`Certificate ${i}`} className="w-full aspect-video object-cover rounded" loading="lazy" />
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Certificate ${i}</span>
                    <Button size="sm" variant="secondary" asChild>
                      <a href="#" download>Download</a>
                    </Button>
                  </div>
                </div>
              ))}
            </section>
          </FinderWindow>
        )}

        {open.skills && (
          <FinderWindow id="skills" title="Skills" onClose={onClose} onFocus={onFocus} zIndex={zIndexFor("skills")}>
            <section className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {['React','TypeScript','Tailwind','Figma','Node','Supabase','Framer Motion','Accessibility','Testing'].map((s) => (
                  <Badge key={s} className="bg-secondary text-foreground border-border">{s}</Badge>
                ))}
              </div>
            </section>
          </FinderWindow>
        )}

        {open.education && (
          <FinderWindow id="education" title="Education" onClose={onClose} onFocus={onFocus} zIndex={zIndexFor("education")}>
            <section className="space-y-6">
              <div className="relative pl-6">
                <span className="absolute left-0 top-1.5 h-3 w-3 rounded-full bg-[hsl(var(--accent))]" />
                <h3 className="font-semibold">M.S. in Design</h3>
                <p className="text-sm text-muted-foreground">University Name • 2022 – 2024</p>
              </div>
              <div className="relative pl-6">
                <span className="absolute left-0 top-1.5 h-3 w-3 rounded-full bg-[hsl(var(--accent))]" />
                <h3 className="font-semibold">B.S. in Computer Science</h3>
                <p className="text-sm text-muted-foreground">University Name • 2018 – 2022</p>
              </div>
            </section>
          </FinderWindow>
        )}

        {open.resume && (
          <FinderWindow id="resume" title="Resume.pdf" onClose={onClose} onFocus={onFocus} zIndex={zIndexFor("resume")} defaultSize={{ width: 800, height: 520 }}>
            <div className="h-full">
              <iframe title="Resume" src="/resume.pdf" className="w-full h-[460px] rounded" />
              <p className="mt-2 text-sm text-muted-foreground">If the PDF doesn’t appear, add your file as public/resume.pdf.</p>
            </div>
          </FinderWindow>
        )}

        {open.socials && (
          <FinderWindow
            id="socials"
            title="Socials"
            onClose={onClose}
            onFocus={onFocus}
            zIndex={zIndexFor("socials")}
            contentClassName="p-0"
          >
            <section className="flex h-full">
              <aside className="w-56 bg-secondary/20 border-r border-border p-2 rounded-bl-md hidden sm:block">
                <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2 px-2">Favorites</div>
                <ul className="space-y-1">
                  {sidebarFavorites.map((item) => (
                    <li 
                      key={item.name}
                      onClick={() => { if (item.id !== 'trash') { onOpen(item.id as AppId) } }}
                      className="flex items-center gap-2 px-2 py-1 rounded text-foreground/90 hover:bg-secondary/60 cursor-pointer"
                    >
                      <item.icon className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">{item.name}</span>
                    </li>
                  ))}
                </ul>
              </aside>
              <div className="flex-1 p-6">
                <section className="space-y-4">
                  <p className="text-sm text-muted-foreground">Find me online at these links:</p>
                  <div className="flex flex-wrap gap-3">
                    <Button asChild>
                      <a href="#" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                        <Linkedin className="h-4 w-4 mr-2" /> LinkedIn
                      </a>
                    </Button>
                    <Button variant="secondary" asChild>
                      <a href="#" target="_blank" rel="noreferrer" aria-label="GitHub">
                        <Github className="h-4 w-4 mr-2" /> GitHub
                      </a>
                    </Button>
                    <Button variant="secondary" asChild>
                      <a href="#" target="_blank" rel="noreferrer" aria-label="Website">
                        <Globe className="h-4 w-4 mr-2" /> Website
                      </a>
                    </Button>
                  </div>
                </section>
              </div>
            </section>
          </FinderWindow>
        )}

        {open.spotify && (
          <Rnd
            ref={spotifyRef}
            default={{
              x: spotifyPosition?.x ?? 100,
              y: spotifyPosition?.y ?? 100,
              width: SPOTIFY_WINDOW_SIZE.width,
              height: SPOTIFY_WINDOW_SIZE.height,
            }}
            minWidth={320}
            minHeight={300}
            bounds="parent"
            style={{ zIndex: zIndexFor("spotify") }}
            onMouseDown={() => onFocus("spotify")}
            className="rounded-lg overflow-hidden shadow-xl"
          >
            <iframe
              title="Spotify Playlist"
              src="https://open.spotify.com/embed/playlist/6hmFt2RtyzqWDponhjHOI7?utm_source=generator&theme=0"
              width="100%"
              height="100%"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="block"
            ></iframe>
          </Rnd>
        )}

        <Dock
          ref={dockRef}
          items={[
            { id: "about", label: "About", imgSrc: "/about.ico", onClick: (id) => onOpen(id as AppId) },
            { id: "projects", label: "Projects", imgSrc: "/lovable-uploads/9859c055-06d2-4bb2-941b-8394087f1d3b.png", onClick: (id) => onOpen(id as AppId) },
            { id: "certs", label: "Certs", imgSrc: "/certs.png", onClick: (id) => onOpen(id as AppId) },
            { id: "skills", label: "Skills", imgSrc: "/settings.png", onClick: (id) => onOpen(id as AppId) },
            { id: "education", label: "Education", imgSrc: "/edu.png", onClick: (id) => onOpen(id as AppId) },
            { id: "resume", label: "Resume", imgSrc: "/pdf.ico", onClick: (id) => onOpen(id as AppId) },
            { id: "socials", label: "Socials", imgSrc: "/socials.png", onClick: (id) => onOpen(id as AppId) },
            { id: "spotify", label: "Spotify", imgSrc: "/spot.ico", onClick: (id, e) => onOpen(id as AppId, e) },
            ...randomDockItems,
          ]}
        />
      </div>
    </div>
  );
};

export default Index;