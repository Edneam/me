import { useState, useEffect } from "react";
import { Quote, RefreshCw, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface AnimeQuote {
    text: string;
    character: string;
    anime: string;
}

export const AnimeQuotesWidget = () => {
    const [quote, setQuote] = useState<AnimeQuote | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isRotating, setIsRotating] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchQuote = async () => {
        setIsLoading(true);
        setIsRotating(true);
        setError(null);

        try {
            const response = await fetch('https://yurippe.vercel.app/api/quotes?show=one piece,detective conan,black clover,code geass,attack on titan,death note&random=1');

            console.log('API Response status:', response.status, response.statusText);

            if (!response.ok) {
                const errorText = await response.text();
                console.error('API Error Response:', errorText);
                throw new Error(`API returned ${response.status}: ${errorText}`);
            }

            const data = await response.json();
            console.log('API Response:', data);

            // API returns an array, get the first item
            const quoteData = Array.isArray(data) ? data[0] : data;

            // Delay to show loading animation
            setTimeout(() => {
                setQuote({
                    text: quoteData.quote,
                    character: quoteData.character || 'Unknown',
                    anime: quoteData.show || 'Unknown Anime'
                });
                setIsLoading(false);
                setIsRotating(false);
            }, 500);
        } catch (error) {
            console.error('Failed to fetch anime quote:', error);
            setError('Failed to load quote');
            setIsLoading(false);
            setIsRotating(false);
        }
    };

    useEffect(() => {
        fetchQuote();
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="absolute top-[60px] right-20 w-[350px] h-[125px] z-0 pointer-events-auto select-none"
        >
            <motion.div
                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                className="h-full w-full bg-black/20 backdrop-blur-2xl border border-white/10 rounded-xl shadow-glass flex flex-col overflow-hidden transition-colors hover:border-white/20 hover:bg-black/30 group relative"
            >
                {/* Glass reflection effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />

                <div className="px-4 pt-3 pb-0 flex justify-between items-center bg-transparent relative z-10">
                    <div className="flex items-center gap-2">
                        <Quote className="text-white/80 h-3.5 w-3.5" />
                        <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Inspiration</span>
                    </div>
                    <button
                        onClick={fetchQuote}
                        disabled={isLoading}
                        className={cn("text-white/40 hover:text-white transition-colors p-1 rounded-full hover:bg-white/10 disabled:opacity-50", isRotating && "animate-spin")}
                        title="Next Quote"
                    >
                        {isLoading ? <Loader2 className="h-3 w-3" /> : <RefreshCw className="h-3 w-3" />}
                    </button>
                </div>

                <div className="px-5 pb-4 pt-0 flex-1 flex flex-col justify-center relative z-10">
                    {error ? (
                        <p className="text-white/60 text-sm italic">
                            {error}. Click refresh to try again.
                        </p>
                    ) : quote ? (
                        <>
                            <p className={cn("text-white/95 text-sm font-medium leading-snug mb-1.5 transition-opacity duration-500 line-clamp-3 drop-shadow-sm", isRotating ? "opacity-0" : "opacity-100")}>
                                "{quote.text}"
                            </p>
                            <div className={cn("flex flex-col gap-0 transition-opacity duration-500 delay-100", isRotating ? "opacity-0" : "opacity-100")}>
                                <p className="text-white/70 text-xs font-semibold drop-shadow-sm">— {quote.character}</p>
                            </div>
                        </>
                    ) : (
                        <p className="text-white/60 text-sm italic">Loading quote...</p>
                    )}
                </div>
            </motion.div>
        </motion.div>
    );
};
