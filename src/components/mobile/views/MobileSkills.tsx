import { motion } from "framer-motion";
import { Shield, Cpu, Terminal, Activity, Zap, Check } from "lucide-react";
import { skillsData } from "@/config/content";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from 'recharts';

export const MobileSkills = () => {
  const flatSkills = Object.values(skillsData).flat().map(skill => ({
    subject: skill.name,
    A: skill.level,
    fullMark: 100
  }));

  return (
    <div className="h-full w-full bg-black flex flex-col relative overflow-hidden">
      {/* HUD Grid Background */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" 
           style={{ 
             backgroundImage: 'radial-gradient(circle, #3b82f6 1px, transparent 1px)', 
             backgroundSize: '30px 30px' 
           }} 
      />
      <div className="absolute top-0 right-0 w-full h-1/3 bg-gradient-to-b from-blue-900/10 to-transparent pointer-events-none" />

      {/* Header */}
      <div className="pt-8 px-6 pb-2 z-10 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-widest uppercase flex items-center gap-2">
            <Cpu className="w-5 h-5 text-blue-500 animate-pulse" />
            SYS_STATS
          </h2>
          <p className="text-[10px] text-blue-400/60 font-mono mt-1">MODULE_LOADED // ABILITIES</p>
        </div>
        <div className="flex gap-1">
          {[1,2,3].map(i => <div key={i} className="w-1 h-1 bg-blue-500 rounded-full animate-ping" style={{ animationDelay: `${i*0.2}s` }} />)}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-24 no-scrollbar relative z-10 px-6">
        
        {/* Radar HUD */}
        <div className="w-full h-[260px] mb-6 relative flex justify-center items-center mt-4">
           <div className="absolute inset-0 border border-blue-500/10 rounded-full border-dashed animate-spin-slow pointer-events-none" />
           <div className="absolute inset-4 border border-blue-500/5 rounded-full animate-reverse-spin pointer-events-none" />
           
           <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={flatSkills}>
              <PolarGrid stroke="#1e3a8a" strokeOpacity={0.3} />
              <PolarAngleAxis dataKey="subject" tick={false} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
              <Radar
                name="Skill Level"
                dataKey="A"
                stroke="#3b82f6"
                strokeWidth={2}
                fill="#3b82f6"
                fillOpacity={0.2}
              />
            </RadarChart>
          </ResponsiveContainer>
          
          {/* Scanning Line Effect */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent h-full w-full animate-scan" />
        </div>

        {/* Skill Modules */}
        <div className="space-y-6">
          {Object.entries(skillsData).map(([category, skills], catIndex) => (
            <motion.div 
              key={category}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: catIndex * 0.15 }}
              className="bg-[#0a0a0a] border border-white/5 rounded-lg overflow-hidden relative group"
            >
              {/* Decor corners */}
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-blue-500/30" />
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-blue-500/30" />

              <div className="bg-white/5 px-4 py-2 flex items-center justify-between border-b border-white/5">
                <span className="text-xs font-bold text-white uppercase tracking-wider">{category}</span>
                <span className="text-[9px] font-mono text-white/30">v.2.0</span>
              </div>

              <div className="p-4 space-y-4">
                {skills.map((skill, index) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-1.5 items-end">
                      <span className="text-xs font-medium text-gray-400 font-mono">{skill.name}</span>
                      <span className="text-[10px] font-bold text-blue-400">{skill.level}%</span>
                    </div>
                    {/* Segmented Bar */}
                    <div className="flex gap-0.5 h-1.5">
                      {[...Array(10)].map((_, i) => (
                        <div 
                          key={i}
                          className={`flex-1 rounded-sm ${
                            (i * 10) < skill.level 
                              ? "bg-blue-600 shadow-[0_0_5px_rgba(37,99,235,0.5)]" 
                              : "bg-white/5"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
