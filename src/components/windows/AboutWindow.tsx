import { Rnd } from "react-rnd";
import { X, Maximize2 } from "lucide-react";

interface AboutWindowProps {
  onClose: () => void;
  onFocus: () => void;
  zIndex: number;
}

export const AboutWindow = ({ onClose, onFocus, zIndex }: AboutWindowProps) => {
  const defaultSize = { width: 600, height: 450 };
  const x = typeof window !== 'undefined' ? (window.innerWidth - defaultSize.width) / 2 : 100;
  const y = typeof window !== 'undefined' ? (window.innerHeight - defaultSize.height) / 2 : 100;

  return (
    <Rnd
      default={{ x, y, ...defaultSize }}
      minWidth={480}
      minHeight={400}
      bounds="parent"
      style={{ zIndex }}
      onMouseDown={onFocus}
      className="bg-black/10 backdrop-blur-2xl border border-white/10 rounded-xl shadow-2xl overflow-hidden"
      dragHandleClassName="about-drag-handle"
    >
      <div className="h-full w-full flex flex-col animate-fade-in">
        {/* Window Header */}
        <header className="about-drag-handle h-9 bg-transparent flex-shrink-0 flex items-center px-3 cursor-move active:cursor-grabbing">
          <div className="flex items-center gap-2">
            <button
              aria-label="Close"
              onClick={onClose}
              className="h-3.5 w-3.5 rounded-full bg-red-500 border border-red-600/50 flex items-center justify-center group"
            >
              <X className="h-2 w-2 text-black/60 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
            <button
              aria-label="Minimize"
              disabled
              className="h-3.5 w-3.5 rounded-full bg-yellow-500 border border-yellow-600/50 flex items-center justify-center group"
            >
              <svg className="h-2 w-2 text-black/60 opacity-0 group-hover:opacity-100 transition-opacity" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 4H7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
            </button>
            <button
              aria-label="Maximize"
              disabled
              className="h-3.5 w-3.5 rounded-full bg-green-500 border border-green-600/50 flex items-center justify-center group"
            >
              <Maximize2 className="h-2 w-2 text-black/60 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          </div>
        </header>

        {/* Window Content */}
        <main className="flex-1 overflow-auto bg-transparent p-6">
          <div className="flex flex-col gap-6">
            <div>
              <h2 className="text-xl font-bold mb-2">About Me</h2>
              <p className="text-muted-foreground">
                Enthusiastic entry-level penetration tester with certifications in networking, penetration testing, and vulnerability management. Completed Google Cybersecurity course and Penetration Tester certification. Strong communicator with an analytical mindset, eager to contribute to securing IT environments.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="/redteam.jpg" alt="Certification photo 1" className="rounded-lg object-cover w-full h-40" />
              <img src="/google.png" alt="Certification photo 2" className="rounded-lg object-cover w-full h-40" />
            </div>
            <div>
                <h3 className="text-lg font-semibold mb-2">Currently Listening To</h3>
                <iframe 
                    title="Spotify Track" 
                    src="https://open.spotify.com/embed/track/0bYg9bo50gSsH3LtXe2SQn?utm_source=generator&theme=0" 
                    width="100%" 
                    height="80" 
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                    loading="lazy"
                    className="rounded-lg"
                ></iframe>
            </div>
          </div>
        </main>
      </div>
    </Rnd>
  );
};