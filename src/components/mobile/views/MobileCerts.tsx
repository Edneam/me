import { motion } from "framer-motion";
import { BadgeCheck, Calendar, Shield, Hash, FileCheck } from "lucide-react";
import { certificationsData } from "@/config/content";

export const MobileCerts = () => {
  return (
    <div className="h-full w-full bg-black flex flex-col relative overflow-hidden">
      {/* Background - Security Mesh */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" 
           style={{ 
             backgroundImage: 'radial-gradient(circle at 1px 1px, #10b981 1px, transparent 0)', 
             backgroundSize: '40px 40px' 
           }} 
      />

      {/* Header */}
      <div className="pt-8 px-6 pb-4 relative z-10 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-green-500/10 border border-green-500/30 rounded-lg">
            <Shield className="w-5 h-5 text-green-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white tracking-wider uppercase font-mono">CREDENTIALS</h2>
            <p className="text-[10px] text-green-500/60 font-mono">Authorized Personnel Only</p>
          </div>
        </div>
      </div>

      {/* Content - Vertical ID Badges */}
      <div className="flex-1 overflow-y-auto px-6 pt-8 pb-24 relative z-10 space-y-6">
        {certificationsData.map((cert, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            className="w-full bg-[#050505] rounded-xl overflow-hidden flex flex-col relative group border border-white/10"
          >
            {/* Holographic Top Bar */}
            <div className="h-1 w-full bg-gradient-to-r from-green-500 via-emerald-400 to-green-500 animate-gradient-x" />
            
            <div className="p-1">
              <div className="bg-[#0a0a0a] rounded-lg border border-white/5 p-4 relative overflow-hidden">
                {/* ID Badge Layout */}
                <div className="flex justify-between items-start mb-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-[9px] text-white/30 font-mono tracking-widest">CERT_ID_{Math.floor(Math.random() * 9000) + 1000}</span>
                    <h3 className="text-lg font-bold text-white leading-tight font-mono max-w-[200px]">{cert.title}</h3>
                  </div>
                  <div className="w-10 h-10 bg-green-500/10 rounded-full flex items-center justify-center border border-green-500/20">
                    <BadgeCheck className="w-5 h-5 text-green-400" />
                  </div>
                </div>

                {/* Cyber Details */}
                <div className="grid grid-cols-2 gap-4 border-t border-dashed border-white/10 pt-4">
                  <div>
                    <span className="text-[8px] text-green-500/50 uppercase tracking-widest block mb-1">Status</span>
                    <span className="text-xs text-white font-mono bg-green-900/20 px-2 py-0.5 rounded text-green-400">VERIFIED</span>
                  </div>
                  <div>
                    <span className="text-[8px] text-white/30 uppercase tracking-widest block mb-1">Issued</span>
                    <span className="text-xs text-white/60 font-mono flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {cert.date}
                    </span>
                  </div>
                </div>

                {/* Decorative Barcode (Visual CSS) */}
                <div className="absolute bottom-4 right-4 opacity-20">
                  <div className="flex gap-0.5 h-6 items-end">
                    {[...Array(12)].map((_, i) => (
                      <div key={i} className="w-0.5 bg-white" style={{ height: `${Math.random() * 100}%` }} />
                    ))}
                  </div>
                </div>

                {/* Watermark */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none transform -rotate-12">
                  <Hash className="w-32 h-32 text-white" />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
