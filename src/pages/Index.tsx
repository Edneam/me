import { useState } from "react";
import { Dock, DockIcon } from "@/components/magicui/dock";
import { InteractiveText } from "@/components/desktop/InteractiveText";
import { Education } from "@/components/desktop/Education";
import { Resume } from "@/components/desktop/Resume";
import { Trash } from "@/components/desktop/Trash";
import { projects, type Project } from "@/data/projects";
import { Folder, GraduationCap, FileText, Trash2, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function IndexPage() {
  const [activeProject, setActiveProject] = useState<Project>(projects[0]);
  const [activeView, setActiveView] = useState<string | null>(null);

  const renderContent = () => {
    switch (activeView) {
      case 'projects':
        return (
          <div className="flex h-full">
            <aside className="w-1/3 border-r border-border p-4 overflow-y-auto">
              <h2 className="text-lg font-semibold mb-4 sticky top-0 bg-background/80 pt-2 pb-2">Projects</h2>
              <ul>
                {projects.map((project) => (
                  <li key={project.id}>
                    <button
                      onClick={() => setActiveProject(project)}
                      className={cn(
                        "w-full text-left p-2 rounded-md hover:bg-muted",
                        activeProject.id === project.id && "bg-muted"
                      )}
                    >
                      {project.name}
                    </button>
                  </li>
                ))}
              </ul>
            </aside>
            <div className="flex-1 p-6 overflow-y-auto">
              <h3 className="text-2xl font-bold text-foreground mb-2">{activeProject.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">({activeProject.name})</p>
              <p className="text-foreground/90 whitespace-pre-wrap">{activeProject.description}</p>
            </div>
          </div>
        );
      case 'education':
        return <Education />;
      case 'resume':
        return <Resume />;
      case 'trash':
        return <Trash />;
      default:
        return null;
    }
  };

  const getTitle = () => {
    switch (activeView) {
      case 'projects':
        return 'Projects';
      case 'education':
        return 'Education';
      case 'resume':
        return 'Resume';
      case 'trash':
        return 'Trash';
      default:
        return '';
    }
  };

  return (
    <div className="h-screen w-screen overflow-hidden bg-background text-foreground font-sans antialiased">
      <div className="relative flex h-full w-full flex-col items-center justify-center">
        {activeView ? (
          <div className="w-[90vw] max-w-[900px] h-[70vh] max-h-[600px] bg-background/50 backdrop-blur-xl rounded-xl border border-white/10 shadow-2xl flex flex-col animate-in fade-in-0 zoom-in-95 duration-300">
            <header className="flex items-center justify-between p-2 border-b border-white/10 flex-shrink-0">
              <span className="font-semibold pl-2 text-sm">{getTitle()}</span>
              <button onClick={() => setActiveView(null)} className="p-1 rounded-md hover:bg-white/10">
                <X size={16} />
              </button>
            </header>
            <div className="flex-1 overflow-hidden">
              {renderContent()}
            </div>
          </div>
        ) : (
          <InteractiveText text="welcome to my portfolio" className="text-5xl font-bold" />
        )}
      </div>

      <div className="pointer-events-none fixed bottom-0 left-0 right-0 h-20">
        <Dock>
          <DockIcon
            className="pointer-events-auto"
            onClick={() => setActiveView('projects')}
          >
            <Folder className="h-full w-full" />
          </DockIcon>
          <DockIcon
            className="pointer-events-auto"
            onClick={() => setActiveView('education')}
          >
            <GraduationCap className="h-full w-full" />
          </DockIcon>
          <DockIcon
            className="pointer-events-auto"
            onClick={() => setActiveView('resume')}
          >
            <FileText className="h-full w-full" />
          </DockIcon>
          <DockIcon
            className="pointer-events-auto"
            onClick={() => setActiveView('trash')}
          >
            <Trash2 className="h-full w-full" />
          </DockIcon>
        </Dock>
      </div>
    </div>
  );
}