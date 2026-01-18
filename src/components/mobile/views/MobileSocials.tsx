import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Globe, ArrowUpRight, Copy, Check } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export const MobileSocials = () => {
  const [copied, setCopied] = useState(false);
  
  const handleCopy = (e: React.MouseEvent, text: string) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const socials = [
    { 
      id: "github",
      name: "GitHub", 
      icon: Github, 
      user: "@chethas", 
      url: "https://github.com/Dawn-Fighter",
      color: "bg-white",
      text: "text-white",
      border: "group-hover:border-white/50"
    },
    { 
      id: "linkedin",
      name: "LinkedIn", 
      icon: Linkedin, 
      user: "Chethas Dileep", 
      url: "https://www.linkedin.com/in/chethas-dileep-530722211/",
      color: "bg-[#0077b5]",
      text: "text-[#0077b5]",
      border: "group-hover:border-[#0077b5]/50"
    },
    { 
      id: "email",
      name: "Email", 
      icon: Mail, 
      user: "chethasdileepz@gmail.com", 
      url: "mailto:chethasdileepz@gmail.com",
      color: "bg-[#ea4335]",
      text: "text-[#ea4335]",
      border: "group-hover:border-[#ea4335]/50"
    },
    { 
      id: "web",
      name: "Website", 
      icon: Globe, 
      user: "edneam.site", 
      url: "https://edneam.site",
      color: "bg-[#10b981]",
      text: "text-[#10b981]",
      border: "group-hover:border-[#10b981]/50"
    },
  ];

  return (
    <div className="h-full w-full bg-black flex flex-col relative overflow-hidden">
      {/* Background Graphic */}
      <div className="absolute top-0 right-0 w-full h-1/2 bg-gradient-to-b from-[#1c1c1e] to-transparent pointer-events-none" />
      
      <div className="flex-1 overflow-y-auto px-6 pt-10 pb-24 relative z-10">
        
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-1 tracking-tight">Connect</h2>
          <p className="text-white/40 text-sm">Find me on the web</p>
        </div>

        <div className="space-y-4">
          {socials.map((social, i) => (
            <motion.a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                "group relative block w-full overflow-hidden rounded-2xl bg-[#121212] border border-white/5 p-5 transition-all duration-300 active:scale-98",
                social.border
              )}
            >
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-4 min-w-0">
                  {/* Icon */}
                  <div className="p-3 rounded-xl bg-white/5 border border-white/5 group-hover:bg-white/10 transition-colors">
                    <social.icon className={cn("w-6 h-6", social.text)} />
                  </div>
                  
                  {/* Text */}
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs font-medium text-white/40 uppercase tracking-wider mb-0.5">
                      {social.name}
                    </span>
                    <span className="text-sm font-bold text-white truncate pr-4">
                      {social.user.replace('mailto:', '')}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {social.id === "web" && (
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                  )}
                  
                  {social.id === "email" && (
                    <button 
                      onClick={(e) => handleCopy(e, social.user.replace('mailto:', ''))}
                      className="p-2 -mr-2 rounded-full hover:bg-white/10 text-white/30 hover:text-white transition-colors"
                    >
                      {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                    </button>
                  )}

                  <ArrowUpRight className="w-5 h-5 text-white/20 group-hover:text-white transition-colors" />
                </div>
              </div>

              {/* Accent Line */}
              <div className={cn("absolute left-0 top-0 bottom-0 w-1 transition-opacity opacity-50 group-hover:opacity-100", social.color)} />
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  );
};
