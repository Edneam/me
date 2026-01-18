import { motion, useInView, useMotionValue, useSpring, animate } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { TypingAnimation } from '@/components/ui/typing-animation';
import { Shield, Zap, MapPin, Terminal, Activity, Mail } from 'lucide-react';

interface AboutViewProps {
    onNavigate?: (view: string) => void;
}

export const AboutView = ({ onNavigate }: AboutViewProps) => {
    return (
        <div className="p-6 h-full overflow-y-auto no-scrollbar relative font-sans">
            {/* Anime/Cyberpunk Grid Background */}
            <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" 
                 style={{ 
                   backgroundImage: 'linear-gradient(rgba(59,130,246,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.1) 1px, transparent 1px)', 
                   backgroundSize: '40px 40px' 
                 }} 
            />
            
            <div className="flex flex-col items-center relative z-10 max-w-lg mx-auto">
                
                {/* Character Header */}
                <div className="flex flex-col items-center mt-6 mb-8 relative">
                    {/* Holographic Ring */}
                    <div className="w-40 h-40 rounded-full border border-blue-500/30 flex items-center justify-center relative">
                        <div className="absolute inset-0 rounded-full border-t border-l border-blue-400/50 animate-spin-slow" />
                        <div className="absolute -inset-2 rounded-full border border-dashed border-white/10 animate-reverse-spin" />
                        
                        <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-blue-500/50 relative z-10 bg-black">
                           <img src="/img1.jpg" alt="Profile" className="w-full h-full object-cover" />
                        </div>
                        
                        {/* Anime Status Tag */}
                        <div className="absolute -bottom-3 bg-black border border-blue-500/50 px-3 py-1 rounded-sm flex items-center gap-2 shadow-[0_0_10px_rgba(59,130,246,0.4)]">
                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                            <span className="text-[10px] font-mono text-blue-300 tracking-widest uppercase">Online</span>
                        </div>
                    </div>
                    
                    <div className="mt-6 text-center">
                        <h2 className="text-3xl font-bold text-white mb-1 tracking-tight flex flex-col">
                            <span className="text-sm font-mono text-blue-500/60 tracking-[0.2em] mb-1">PROFILE_ID: 〇六九</span>
                            Chethas Dileep
                        </h2>
                        <p className="text-white/40 text-xs tracking-widest uppercase font-medium mt-1">
                            セキュリティ専門家 // Cybersecurity
                        </p>
                    </div>
                </div>

                {/* Stats Grid (RPG Style) */}
                <div className="grid grid-cols-3 gap-3 mb-8 w-full">
                    {[
                        { label: "ROLE", val: "Red Team", icon: Shield },
                        { label: "LOC", val: "India", icon: MapPin },
                        { label: "EXP", val: "Lvl. 99", icon: Zap },
                    ].map((stat, i) => (
                        <div key={i} className="bg-[#1c1c1e] border border-white/10 rounded-xl p-3 flex flex-col items-center justify-center text-center group hover:border-blue-500/30 transition-colors">
                            <stat.icon className="w-4 h-4 text-blue-500 mb-1 opacity-70 group-hover:opacity-100" />
                            <span className="text-[9px] text-white/30 font-mono mb-0.5">{stat.label}</span>
                            <span className="text-xs font-bold text-white">{stat.val}</span>
                        </div>
                    ))}
                </div>

                {/* Terminal Bio */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="w-full flex-1"
                >
                    <div className="bg-black/40 backdrop-blur-md rounded-xl border border-white/10 overflow-hidden relative shadow-2xl">
                        {/* Terminal Header */}
                        <div className="h-8 bg-white/5 border-b border-white/5 flex items-center px-3 justify-between">
                            <div className="flex gap-1.5">
                                <div className="w-2.5 h-2.5 rounded-full bg-red-500/20" />
                                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20" />
                                <div className="w-2.5 h-2.5 rounded-full bg-green-500/20" />
                            </div>
                            <span className="text-[10px] font-mono text-white/30">bio.exe</span>
                        </div>

                        <div className="p-6 font-mono text-sm leading-6 text-gray-300 relative">
                            <div className="absolute top-0 left-0 w-[1px] h-full bg-gradient-to-b from-blue-500/0 via-blue-500/20 to-blue-500/0" />
                            
                            <p className="mb-4">
                                <span className="text-blue-400">{">"}</span> System initialization...<br/>
                                <span className="text-blue-400">{">"}</span> Loading objective: <span className="text-white">Defense through Offense.</span>
                            </p>
                            <p className="mb-4 text-white/80">
                                I craft custom pentesting tools and dissect zero-day vulnerabilities. My mission is to outsmart threats before they manifest.
                            </p>
                            <div className="flex items-center gap-2 text-xs text-blue-400/60 mt-4 pt-4 border-t border-white/5">
                                <Activity className="w-3 h-3" />
                                <span>Scanning for vulnerabilities...</span>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* CTA */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="w-full mt-6"
                >
                    <a 
                        href="mailto:chethasdileepz@gmail.com" 
                        className="group relative w-full bg-white text-black p-4 rounded-xl font-bold flex items-center justify-center gap-3 overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-shadow"
                    >
                        <div className="absolute inset-0 bg-blue-500 mix-blend-overlay opacity-0 group-hover:opacity-20 transition-opacity" />
                        <Mail className="w-4 h-4" />
                        <span>INITIALIZE_CONTACT</span>
                        <div className="w-1 h-4 bg-black animate-pulse" />
                    </a>
                </motion.div>

            </div>
        </div>
    );
};
