import { motion } from "framer-motion";
import { ExternalLink, Music } from "lucide-react";

export const MobileSpotify = () => {
  return (
    <div className="h-full w-full bg-black flex flex-col relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1db954]/20 via-black to-black pointer-events-none" />
      <div className="absolute top-[-20%] left-[-20%] w-[140%] h-[50%] bg-[#1db954]/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="flex-1 flex flex-col px-6 pt-12 pb-24 relative z-10">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-white mb-1 tracking-tight">Music</h2>
            <p className="text-[#1db954] text-sm font-medium tracking-wide uppercase">My Playlist</p>
          </div>
          <Music className="text-[#1db954] w-6 h-6 animate-pulse" />
        </div>

        {/* Player Container */}
        <div className="flex-1 flex flex-col justify-center max-h-[500px]">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative w-full aspect-[3/4] bg-[#121212] rounded-3xl overflow-hidden shadow-2xl border border-white/5"
          >
            {/* The Actual Player */}
            <iframe
              src="https://open.spotify.com/embed/playlist/6hmFt2RtyzqWDponhjHOI7?utm_source=generator&theme=0"
              width="100%"
              height="100%"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="absolute inset-0 w-full h-full"
            />
          </motion.div>

          <p className="text-center text-white/30 text-xs mt-6 font-medium">
            Use the player above to control playback
          </p>
        </div>

        {/* Footer Action */}
        <div className="mt-auto pt-6 flex justify-center">
          <a 
            href="https://open.spotify.com/playlist/6hmFt2RtyzqWDponhjHOI7" 
            target="_blank" 
            rel="noreferrer"
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#1db954] text-black font-bold text-sm hover:bg-[#1ed760] transition-colors shadow-lg shadow-green-900/20 active:scale-95"
          >
            <span>Open in Spotify App</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

      </div>
    </div>
  );
};
