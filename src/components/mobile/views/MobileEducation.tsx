import { motion } from "framer-motion";
import { GraduationCap, MapPin, CalendarDays, Award, Terminal, CheckCircle2 } from "lucide-react";
import { EDUCATION } from "@/config/profile";

const STATUS_THEME = {
  COMPLETED: {
    color: "text-green-400",
    borderColor: "border-green-500/30",
    glow: "",
    icon: CheckCircle2,
    timelineColor: "border-l-green-500",
  },
} as const;

export const MobileEducation = () => {
  return (
    <div className="h-full w-full bg-black flex flex-col relative overflow-hidden">
      {/* Background Graphic - Data Stream */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <div className="absolute left-8 top-0 bottom-0 w-[1px] bg-gradient-to-b from-blue-500 via-green-500 to-transparent dashed-line" />
      </div>
      
      {/* Header */}
      <div className="pt-8 px-6 pb-4 relative z-10 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-500/10 border border-blue-500/30 rounded-lg">
            <Terminal className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white tracking-wider uppercase font-mono">ACADEMIC_LOG</h2>
            <p className="text-[10px] text-blue-500/60 font-mono">Tracing educational path...</p>
          </div>
        </div>
        <div className="text-xs text-white/20 font-mono">v.1.0</div>
      </div>

      <div className="flex-1 overflow-y-auto pt-8 pb-24 relative px-4">
        <div className="relative max-w-sm mx-auto space-y-8">
          
          {/* Main Timeline Line - Cyber Style */}
          <div className="absolute left-[19px] top-4 bottom-0 w-[2px] bg-[#1c1c1e] z-0">
            <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-green-500 via-green-500 to-transparent" />
          </div>

          {EDUCATION.map((edu, i) => {
            const theme = STATUS_THEME[edu.status];
            const Icon = theme.icon;
            return (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.2 }}
                className="relative pl-14 group"
              >
                {/* Timeline Node - Hexagon */}
                <div className={`absolute left-0 top-0 w-10 h-10 -translate-x-0 flex items-center justify-center bg-black border ${theme.borderColor} z-10 clip-path-hexagon`}>
                  <div className={`absolute inset-0 bg-black m-[2px] clip-path-hexagon flex items-center justify-center`}>
                    <Icon className={`w-4 h-4 ${theme.color}`} />
                  </div>
                </div>

                {/* Data Card */}
                <div className={`relative overflow-hidden rounded-r-xl rounded-bl-xl border-l-2 ${theme.timelineColor} bg-[#0a0a0a] border-y border-r border-white/5 p-5 transition-all active:scale-[0.98]`}>
                  
                  {/* Scanline overlay */}
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(18,18,18,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-0 bg-[length:100%_4px,6px_100%] pointer-events-none opacity-20" />

                  <div className="relative z-10">
                    {/* Metadata Header */}
                    <div className="flex justify-between items-start mb-3 border-b border-white/5 pb-2">
                      <span className={`text-[9px] font-mono tracking-widest ${theme.color}`}>
                        [{edu.status}]
                      </span>
                      <span className="text-[9px] font-mono text-white/30">
                        HTTP/{edu.code}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-white leading-tight mb-1 font-mono">{edu.degree}</h3>
                    <p className="text-white/60 text-xs mb-4 font-mono">{edu.school}</p>
                    
                    {/* Details Grid */}
                    <div className="grid grid-cols-2 gap-y-2 gap-x-4">
                      <div className="flex items-center gap-2">
                        <CalendarDays className="w-3 h-3 text-white/30" />
                        <span className="text-xs text-white/50 font-mono">{edu.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3 h-3 text-white/30" />
                        <span className="text-xs text-white/50 font-mono">{edu.location}</span>
                      </div>
                    </div>

                    {'grade' in edu && edu.grade && (
                      <div className="mt-4 inline-block px-3 py-1 bg-green-500/10 border border-green-500/20 text-green-400 text-[10px] font-mono tracking-wider">
                        {edu.grade}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
