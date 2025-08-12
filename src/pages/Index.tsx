import { useMemo, useState } from "react";
import { Folder, FileText, User, Briefcase, Award, Wrench, GraduationCap, MessageSquare, Github, Linkedin, Globe } from "lucide-react";
import { DesktopIcon } from "@/components/desktop/DesktopIcon";
import { FinderWindow } from "@/components/desktop/FinderWindow";
import { Dock } from "@/components/desktop/Dock";
import { StickyNote } from "@/components/desktop/StickyNote";
import { ParticleBackground } from "@/components/desktop/ParticleBackground";
import { TopBar } from "@/components/desktop/TopBar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const Index = () => {
  type AppId = "about" | "projects" | "certs" | "skills" | "education" | "resume" | "socials";

  const [open, setOpen] = useState<Record<AppId, boolean>>({
    about: true,       // EDIT: set to true/false to open About on load
    projects: false,   // EDIT: default visibility for Projects window
    certs: false,      // EDIT: default visibility for Certifications window
    skills: false,     // EDIT: default visibility for Skills window
    education: false,  // EDIT: default visibility for Education window
    resume: false,     // EDIT: default visibility for Resume window
    socials: false,    // EDIT: default visibility for Socials window
  });

  const [zOrder, setZOrder] = useState<AppId[]>(["about"]);

  const onOpen = (id: AppId) => {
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
  // EDIT: Helper to scatter desktop icons (0..1 = relative position)
  const getPos = (xp: number, yp: number) => ({
    x: Math.round(((typeof window !== 'undefined' ? window.innerWidth : 1280) - 100) * xp),
    y: Math.round(((typeof window !== 'undefined' ? window.innerHeight : 800) - 120) * yp),
  });

  // EDIT: Desktop icons configuration (labels, positions, and optional imgSrc for folder image)
  const icons = useMemo(
    () => [
      { id: "about" as AppId, label: "About Me", imgSrc: "/lovable-uploads/9859c055-06d2-4bb2-941b-8394087f1d3b.png", Icon: undefined, pos: getPos(0.07, 0.20) },
      { id: "projects" as AppId, label: "Projects", imgSrc: "/lovable-uploads/9859c055-06d2-4bb2-941b-8394087f1d3b.png", Icon: undefined, pos: getPos(0.32, 0.22) },
      { id: "certs" as AppId, label: "Certifications", imgSrc: "/lovable-uploads/9859c055-06d2-4bb2-941b-8394087f1d3b.png", Icon: undefined, pos: getPos(0.75, 0.26) },
      { id: "skills" as AppId, label: "Skills", imgSrc: "/lovable-uploads/9859c055-06d2-4bb2-941b-8394087f1d3b.png", Icon: undefined, pos: getPos(0.20, 0.56) },
      { id: "education" as AppId, label: "Education", imgSrc: "/lovable-uploads/9859c055-06d2-4bb2-941b-8394087f1d3b.png", Icon: undefined, pos: getPos(0.52, 0.62) },
      { id: "resume" as AppId, label: "Resume.pdf", Icon: FileText, pos: getPos(0.84, 0.44) },
      { id: "socials" as AppId, label: "Socials", Icon: MessageSquare, pos: getPos(0.68, 0.74) },
    ], []
  );

  return (
    <div className="min-h-screen desktop-grid relative overflow-hidden">
      <TopBar onOpen={(id) => onOpen(id as any)} />
      <h1 className="sr-only">Interactive Mac Desktop Portfolio</h1>
      <ParticleBackground />

      {/* Desktop icons */}
      <div className="relative h-screen w-full">
        {icons.map((it) => (
          <DesktopIcon key={it.id} id={it.id} label={it.label} Icon={it.Icon} imgSrc={(it as any).imgSrc} defaultPosition={it.pos} onOpen={() => onOpen(it.id)} />
        ))}

        {/* Sticky note widget */}
        <StickyNote />

        {/* Windows */}
        {open.about && (
          <FinderWindow id="about" title="About Me" onClose={onClose} onFocus={onFocus} zIndex={zIndexFor("about")}>
            <article className="prose prose-invert max-w-none">
              <h2 className="text-xl font-semibold">Hello! 👋</h2>
              {/* EDIT: Replace the two paragraphs below with your bio */}
              <p>
                I'm a multidisciplinary creator who loves building delightful digital experiences. This portfolio mimics a macOS desktop—drag icons, open windows, and explore.
              </p>
              <p>
                I focus on clean interfaces, smooth motion, and a premium feel. Have a look around and reach out if you'd like to collaborate.
              </p>
            </article>
          </FinderWindow>
        )}

        {open.projects && (
          <FinderWindow id="projects" title="Projects" onClose={onClose} onFocus={onFocus} zIndex={zIndexFor("projects")}>
            <section className="flex h-full">
              <aside className="w-56 bg-secondary/50 border-r p-3 rounded-l-md hidden sm:block">
                <div className="text-[10px] uppercase tracking-wide text-muted-foreground mb-2">Section Header</div>
                <ul className="space-y-1">
                  {/* EDIT: Sidebar quick links */}
                  {['Work','About Me','Resume','Trash'].map((i) => (
                    <li key={i} className="px-2 py-1 rounded hover:bg-secondary">
                      <span className="text-sm">{i}</span>
                    </li>
                  ))}
                </ul>
                <div className="text-[10px] uppercase tracking-wide text-muted-foreground mt-4 mb-2">Section Header</div>
                <ul className="space-y-1">
                  {/* EDIT: Project list in the sidebar */}
                  {['Project 01','Project 02','Project 03','Project 04'].map((i, idx) => (
                    <li key={i} className={`px-2 py-1 rounded ${idx===0 ? 'bg-secondary' : 'hover:bg-secondary'}`}>
                      <span className="text-sm">{i}</span>
                    </li>
                  ))}
                </ul>
              </aside>
              <div className="flex-1">
                <div className="px-4 py-3 border-b">
                  <h3 className="text-base font-semibold">AbsolutMess (Project 01)</h3>
                  <p className="text-xs text-muted-foreground">Visual Design & UI</p>
                </div>
                <div className="p-4 grid grid-cols-3 gap-6 md:gap-8 place-items-center content-start">
                  {/* Folder item */}
                  <button className="group text-center">
                    <div className="relative mx-auto h-16 w-16">
                      <div className="pointer-events-none absolute inset-0 rounded-md border border-foreground/20 bg-foreground/10 opacity-0 transition group-hover:opacity-100" />
                      <img src="/lovable-uploads/9859c055-06d2-4bb2-941b-8394087f1d3b.png" alt="Folder" className="h-12 w-12 object-contain mx-auto" />
                    </div>
                    <span className="mt-1 inline-block rounded px-1.5 py-0.5 bg-transparent text-xs text-foreground/80 transition group-hover:bg-[hsl(var(--selection))] group-hover:text-[hsl(var(--selection-foreground))]">Full case study.fig</span>
                  </button>

                  {/* TL;DR file */}
                  <button className="group text-center">
                    <div className="relative mx-auto h-16 w-16 flex items-center justify-center">
                      <div className="pointer-events-none absolute inset-0 rounded-md border border-foreground/20 bg-foreground/10 opacity-0 transition group-hover:opacity-100" />
                      <FileText className="h-12 w-12" />
                    </div>
                    <span className="mt-1 inline-block rounded px-1.5 py-0.5 text-xs transition group-hover:bg-[hsl(var(--selection))] group-hover:text-[hsl(var(--selection-foreground))]">TL;DR.txt</span>
                  </button>

                  {/* Website */}
                  <button className="group text-center">
                    <div className="relative mx-auto h-16 w-16 flex items-center justify-center">
                      <div className="pointer-events-none absolute inset-0 rounded-md border border-foreground/20 bg-foreground/10 opacity-0 transition group-hover:opacity-100" />
                      <Globe className="h-12 w-12" />
                    </div>
                    <span className="mt-1 inline-block rounded px-1.5 py-0.5 text-xs transition group-hover:bg-[hsl(var(--selection))] group-hover:text-[hsl(var(--selection-foreground))]">example.com</span>
                  </button>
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
                  {/* EDIT: Replace with your certificate thumbnail */}
                  <img src="/placeholder.svg" alt={`Certificate ${i}`} className="w-full aspect-video object-cover rounded" loading="lazy" />
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Certificate {i}</span>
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
          <FinderWindow id="socials" title="Socials" onClose={onClose} onFocus={onFocus} zIndex={zIndexFor("socials")}>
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
          </FinderWindow>
        )}

        {/* Dock */}
        <Dock
          items={[
            { id: "about", label: "About", Icon: User, onClick: () => onOpen("about") },
            { id: "projects", label: "Projects", Icon: Folder, onClick: () => onOpen("projects") },
            { id: "certs", label: "Certs", Icon: Award, onClick: () => onOpen("certs") },
            { id: "skills", label: "Skills", Icon: Wrench, onClick: () => onOpen("skills") },
            { id: "education", label: "Education", Icon: GraduationCap, onClick: () => onOpen("education") },
            { id: "resume", label: "Resume", Icon: FileText, onClick: () => onOpen("resume") },
            { id: "socials", label: "Socials", Icon: MessageSquare, onClick: () => onOpen("socials") },
          ]}
        />
      </div>
    </div>
  );
};

export default Index;
