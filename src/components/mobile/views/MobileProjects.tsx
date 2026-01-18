import { motion } from "framer-motion";
import { Folder, ArrowRight, Github, ExternalLink, Code2, ChevronDown, Lock, Terminal } from "lucide-react";
import { projectsData } from "@/config/content";
import { cn } from "@/lib/utils";
import { useRef, useEffect } from "react";

export const MobileProjects = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const displayProjects = [...projectsData, { ...projectsData[0], id: 'loop-start' }];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const { scrollTop, clientHeight, scrollHeight } = container;
      if (scrollTop + clientHeight >= scrollHeight - 5) {
        container.scrollTop = 0;
      }
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="h-full w-full bg-black relative overflow-hidden">
      {/* Cyber Grid Background */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" 
           style={{ 
             backgroundImage: 'linear-gradient(rgba(59,130,246,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.1) 1px, transparent 1px)', 
             backgroundSize: '20px 20px' 
           }} 
      />

      <div 
        ref={containerRef}
        className="h-full w-full overflow-y-scroll snap-y snap-mandatory no-scrollbar scroll-smooth relative z-10"
      >
        {displayProjects.map((project, index) => {
          const githubLink = project.files?.find(f => f.type === 'site')?.name || '#';
          const isClone = index === displayProjects.length - 1;

          return (
            <div 
              key={`${project.id}-${index}`} 
              className="h-full w-full snap-start snap-always relative flex flex-col justify-between"
            >
              {/* Header / Status Bar */}
              <div className="pt-6 px-6 flex justify-between items-center w-full relative z-20">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                  <span className="text-[10px] font-mono text-red-500 tracking-widest uppercase">Top Secret</span>
                </div>
                <div className="text-[10px] font-mono text-blue-500/50">
                  FILE_{String(index + 1).padStart(3, '0')}
                </div>
              </div>

              {/* Central Visual */}
              <div className="absolute inset-0 flex items-center justify-center z-0">
                <div className="relative w-64 h-64 border border-blue-500/20 rounded-full flex items-center justify-center">
                  <div className="absolute inset-0 border border-blue-500/10 rounded-full animate-ping-slow" />
                  <div className="absolute inset-0 bg-blue-900/5 rounded-full blur-3xl" />
                  
                  {/* Hexagon Frame */}
                  <div className="relative w-48 h-48 bg-black/50 backdrop-blur-sm border border-blue-500/30 clip-path-hexagon flex items-center justify-center group">
                    <div className="absolute inset-0 bg-blue-500/5 group-hover:bg-blue-500/10 transition-colors" />
                    <Code2 className="w-16 h-16 text-blue-400 drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                    
                    {/* Rotating Rings */}
                    <div className="absolute inset-0 border-2 border-dashed border-blue-500/20 rounded-full animate-spin-slow" />
                  </div>
                </div>
              </div>

              {/* Data Panel */}
              <div className="relative z-10 w-full bg-gradient-to-t from-black via-black/95 to-transparent pt-32 px-6 pb-8 mt-auto">
                {/* Decorative scanning line */}
                <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-blue-500/50 to-transparent mb-6" />

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: false }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Terminal className="w-4 h-4 text-blue-500" />
                    <span className="text-xs font-mono text-blue-400">PROJECT_CODENAME:</span>
                  </div>
                  
                  <h2 className="text-3xl font-bold text-white mb-4 tracking-tight glitch-text">
                    {project.title}
                  </h2>
                  
                  <div className="bg-[#1c1c1e]/50 border-l-2 border-blue-500 pl-4 py-1 mb-6">
                    <p className="text-gray-400 text-xs leading-relaxed font-mono">
                      {project.description}
                    </p>
                  </div>

                  {/* Cyber Button */}
                  <a
                    href={githubLink}
                    target="_blank"
                    rel="noreferrer"
                    className="group relative w-full h-12 bg-blue-600/10 border border-blue-500/30 flex items-center justify-center gap-2 overflow-hidden hover:bg-blue-600/20 transition-all active:scale-95"
                  >
                    <div className="absolute inset-0 bg-blue-500/10 transform -skew-x-12 translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
                    <Github className="w-4 h-4 text-blue-400 z-10" />
                    <span className="text-sm font-bold text-blue-100 tracking-wider z-10">ACCESS_SOURCE_CODE</span>
                    <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-blue-400" />
                    <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-blue-400" />
                  </a>
                </motion.div>

                {/* Loop Indicator */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 opacity-30 animate-bounce">
                  <ChevronDown className="w-4 h-4 text-blue-500" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
