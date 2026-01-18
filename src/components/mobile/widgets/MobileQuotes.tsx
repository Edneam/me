import { useState, useEffect } from "react";
import { Quote, RefreshCw, Loader2, Sparkles, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface AnimeQuote {
    text: string;
    character: string;
    anime: string;
}

export const MobileQuotes = () => {
    const [quote, setQuote] = useState<AnimeQuote | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const fetchQuote = async () => {
        setIsLoading(true);
        try {
            const response = await fetch('https://yurippe.vercel.app/api/quotes?show=one piece,detective conan,black clover,code geass,attack on titan,death note&random=1');
            const data = await response.json();
            const quoteData = Array.isArray(data) ? data[0] : data;
            
            // Artificial delay for effect
            setTimeout(() => {
                setQuote({
                    text: quoteData.quote,
                    character: quoteData.character || 'Unknown',
                    anime: quoteData.show || 'Unknown Anime'
                });
                setIsLoading(false);
            }, 800);
        } catch (error) {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchQuote();
    }, []);

    return (
        <div className="h-full w-full bg-black flex flex-col relative overflow-hidden">
            {/* Matrix Rain Background (Simulated with Gradient & Noise) */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-purple-900/10 via-black to-black" />
            
            {/* Animated Scanning Line */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-purple-500/50 shadow-[0_0_15px_rgba(168,85,247,0.5)] animate-scan-slow opacity-50 pointer-events-none" />

            <div className="flex-1 flex flex-col items-center justify-center p-8 relative z-10">
                <AnimatePresence mode="wait">
                    {isLoading ? (
                        <motion.div
                            key="loading"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex flex-col items-center gap-4"
                        >
                            <div className="w-16 h-16 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin" />
                            <p className="text-purple-400 font-mono text-xs tracking-widest animate-pulse">DECRYPTING_MESSAGE...</p>
                        </motion.div>
                    ) : quote ? (
                        <motion.div 
                            key={quote.text}
                            initial={{ opacity: 0, y: 10, filter: "blur(8px)" }}
                            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="w-full flex flex-col items-center text-center"
                        >
                            <div className="mb-8 relative">
                                <Quote className="h-12 w-12 text-purple-500 opacity-80" />
                                <div className="absolute inset-0 bg-purple-500 blur-2xl opacity-20" />
                            </div>
                            
                            <h2 className="text-xl md:text-2xl font-bold text-white leading-relaxed mb-8 drop-shadow-lg tracking-wide relative">
                                <span className="absolute -left-4 -top-4 text-purple-500/20 text-4xl font-serif">"</span>
                                {quote.text}
                                <span className="absolute -right-4 -bottom-4 text-purple-500/20 text-4xl font-serif">"</span>
                            </h2>

                            <div className="flex flex-col items-center gap-2 border-t border-purple-500/30 pt-6 w-full max-w-[200px]">
                                <span className="text-sm font-bold text-purple-400 tracking-widest uppercase">{quote.character}</span>
                                <span className="text-[10px] text-gray-500 font-mono tracking-widest">SOURCE: {quote.anime}</span>
                            </div>
                        </motion.div>
                    ) : null}
                </AnimatePresence>
            </div>

            {/* Bottom Interaction Area */}
            <div className="p-8 w-full flex justify-center relative z-10">
                <button 
                    onClick={fetchQuote} 
                    disabled={isLoading}
                    className="group relative px-8 py-4 bg-purple-900/20 border border-purple-500/30 rounded-xl overflow-hidden hover:bg-purple-900/30 transition-all active:scale-95 disabled:opacity-50"
                >
                    <div className="absolute inset-0 bg-purple-500/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    <div className="flex items-center gap-3">
                        <Terminal className="w-4 h-4 text-purple-400" />
                        <span className="text-xs font-bold text-purple-100 tracking-widest uppercase">DECRYPT_NEW_SIGNAL</span>
                    </div>
                </button>
            </div>
        </div>
    );
};
