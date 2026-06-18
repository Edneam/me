import { useState, useEffect } from "react";
import { RefreshCcw, Newspaper, ExternalLink, Clock, ShieldAlert, Radio, Activity } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface NewsItem {
    id: number;
    title: string;
    source: string;
    time: string;
    url: string;
}

interface AlgoliaHit {
    objectID: string;
    title: string;
    url: string;
    created_at_i: number;
}

const SECURITY_KEYWORDS = [
    'security', 'vulnerability', 'breach', 'hack', 'exploit',
    'malware', 'ransomware', 'encryption', 'privacy', 'cyber',
    'attack', 'threat', 'zero-day', 'data leak', 'pentesting',
    'authentication', 'firewall', 'nsa', 'fbi', 'cve', 'linux', 'crypto'
];

const formatTimeAgo = (timestamp: number): string => {
    // Algolia returns timestamp in seconds (sometimes ms? usually seconds for created_at_i)
    const now = Date.now() / 1000;
    const diff = now - timestamp;
    if (diff < 3600) return `${Math.floor(diff / 60)}M`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}H`;
    return `${Math.floor(diff / 86400)}D`;
};

const isSecurityRelated = (title: string): boolean => {
    const lowerTitle = title.toLowerCase();
    return SECURITY_KEYWORDS.some(keyword => lowerTitle.includes(keyword));
};

export const MobileNews = () => {
    const [news, setNews] = useState<NewsItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchNews = async () => {
        setLoading(true);
        setError(null);
        try {
            // Optimized Algolia query: minimal fields, 20 hits
            const response = await fetch('https://hn.algolia.com/api/v1/search_by_date?tags=story&hitsPerPage=20&attributesToRetrieve=objectID,title,url,created_at_i');
            const data = await response.json();

            const formattedNews = data.hits
                .filter((item: AlgoliaHit) => item.title && item.url)
                .map((item: AlgoliaHit) => ({
                    id: item.objectID,
                    title: item.title,
                    source: "HACKER_NEWS",
                    time: formatTimeAgo(item.created_at_i),
                    timestamp: item.created_at_i,
                    url: item.url
                }));

            // Optional: Sort to put security news at top visually, or just keep chronological
            // Let's keep chronological but highlight security ones
            setNews(formattedNews);
            setLoading(false);
        } catch (err) {
            setError('SIGNAL_LOST');
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchNews();
    }, []);

    return (
        <div className="h-full w-full bg-black flex flex-col relative overflow-hidden font-mono">
            {/* Background Grid */}
            <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" 
                 style={{ 
                   backgroundImage: 'linear-gradient(rgba(239,68,68,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(239,68,68,0.1) 1px, transparent 1px)', 
                   backgroundSize: '20px 20px' 
                 }} 
            />

            {/* Header */}
            <div className="flex items-center justify-between px-6 pt-8 pb-4 relative z-10 bg-black/80 backdrop-blur-sm border-b border-red-900/30">
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Radio className="h-5 w-5 text-red-500 animate-pulse" />
                        <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full animate-ping" />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-white tracking-widest uppercase">INTEL_FEED</h2>
                        <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                            <p className="text-[9px] text-green-500/80 tracking-widest">LIVE_CONNECTION</p>
                        </div>
                    </div>
                </div>
                <button 
                    onClick={fetchNews} 
                    className={cn("p-2 rounded-lg border border-red-500/20 text-red-500 hover:bg-red-900/20 transition-colors active:scale-95", loading && "animate-spin")}
                >
                    <RefreshCcw className="h-4 w-4" />
                </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 p-4 pb-24 relative z-10 no-scrollbar">
                {loading ? (
                    [...Array(6)].map((_, i) => (
                        <div key={i} className="animate-pulse bg-[#1c1c1e] border border-white/5 rounded-sm p-4 h-24 w-full flex flex-col gap-2">
                            <div className="h-2 bg-white/10 w-20" />
                            <div className="h-4 bg-white/10 w-full" />
                            <div className="h-4 bg-white/10 w-2/3" />
                        </div>
                    ))
                ) : error ? (
                    <div className="flex flex-col items-center justify-center h-64 text-red-500/50 gap-2">
                        <ShieldAlert className="w-12 h-12" />
                        <p className="tracking-widest uppercase">{error}</p>
                        <button onClick={fetchNews} className="text-xs border border-red-500/30 px-4 py-2 hover:bg-red-900/20">RETRY_CONNECTION</button>
                    </div>
                ) : (
                    <AnimatePresence>
                        {news.map((item, index) => (
                            <motion.a
                                key={item.id}
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="block group relative bg-[#0a0a0a] border-l-2 border-l-transparent hover:border-l-red-500 border-y border-r border-white/5 p-4 transition-all hover:bg-white/5"
                            >
                                <div className="flex justify-between items-start gap-4">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="text-[10px] text-white/30 tracking-widest">
                                                [{item.time}]
                                            </span>
                                            {isSecurityRelated(item.title) && (
                                                <span className="px-1.5 py-0.5 text-[8px] font-bold bg-red-500/20 text-red-500 border border-red-500/30 uppercase tracking-widest blink-slow">
                                                    CRITICAL
                                                </span>
                                            )}
                                        </div>
                                        <h3 className="text-sm font-medium text-white/90 leading-relaxed font-sans group-hover:text-red-400 transition-colors">
                                            {item.title}
                                        </h3>
                                        <div className="mt-3 flex items-center justify-between text-[10px] text-white/20 uppercase tracking-widest">
                                            <span className="flex items-center gap-1">
                                                SOURCE: {item.source}
                                            </span>
                                            <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity text-red-500" />
                                        </div>
                                    </div>
                                </div>
                            </motion.a>
                        ))}
                    </AnimatePresence>
                )}
            </div>
        </div>
    );
};
