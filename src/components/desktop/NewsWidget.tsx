import { useQuery } from "@tanstack/react-query";
import { RefreshCcw, Newspaper } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface NewsItem {
    id: number;
    title: string;
    source: string;
    time: string;
    url: string;
}

interface HNStory {
    id: number;
    title: string;
    url?: string;
    by: string;
    time: number;
}

const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.06 } }
};

const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    show: { opacity: 1, x: 0 }
};

const SECURITY_KEYWORDS = [
    'security', 'vulnerability', 'breach', 'hack', 'exploit',
    'malware', 'ransomware', 'encryption', 'privacy', 'cyber',
    'attack', 'threat', 'zero-day', 'data leak', 'pentesting',
    'authentication', 'firewall', 'nsa', 'fbi', 'cve'
];

const formatTimeAgo = (timestamp: number): string => {
    const diff = Date.now() / 1000 - timestamp;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
};

const isSecurityRelated = (title: string): boolean => {
    const lower = title.toLowerCase();
    return SECURITY_KEYWORDS.some(k => lower.includes(k));
};

// 15 stories, batched 5 at a time, cancel-aware. Cached 5min via TanStack Query.
const fetchSecurityNews = async (signal?: AbortSignal): Promise<NewsItem[]> => {
    const TOTAL = 15;
    const BATCH = 5;

    const topRes = await fetch('https://hacker-news.firebaseio.com/v0/topstories.json', { signal });
    const topIds: number[] = await topRes.json();

    const stories: HNStory[] = [];
    for (let i = 0; i < TOTAL && i < topIds.length; i += BATCH) {
        const chunk = topIds.slice(i, i + BATCH);
        const results = await Promise.all(chunk.map(async id => {
            const r = await fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`, { signal });
            return r.json() as Promise<HNStory>;
        }));
        stories.push(...results);
    }

    const valid = stories.filter(s => s && s.title);
    const security = valid.filter(s => isSecurityRelated(s.title));
    const merged = [
        ...security,
        ...valid.filter(s => !security.find(x => x.id === s.id))
    ].slice(0, 15);

    return merged.map(s => ({
        id: s.id,
        title: s.title,
        source: "Hacker News",
        time: formatTimeAgo(s.time),
        url: s.url || `https://news.ycombinator.com/item?id=${s.id}`
    }));
};

export const NewsWidget = () => {
    const { data: news = [], isLoading: loading, error, refetch, isFetching } = useQuery({
        queryKey: ['hn-security-news'],
        queryFn: ({ signal }) => fetchSecurityNews(signal),
        staleTime: 5 * 60_000,
        gcTime: 10 * 60_000,
        retry: 1,
    });

    return (
        <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
            className="absolute top-[290px] right-12 w-[350px] h-[500px] z-0 pointer-events-auto"
        >
            <motion.div
                whileHover={{ scale: 1.01 }}
                className="h-full w-full bg-black/20 backdrop-blur-xl border border-white/10 rounded-xl shadow-glass flex flex-col overflow-hidden transition-all hover:border-white/20 hover:bg-black/30 group relative"
            >
                <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />

                <div className="p-4 border-b border-white/5 flex items-center justify-between relative z-10">
                    <div className="flex items-center gap-2">
                        <Newspaper className="h-4 w-4 text-white/80" />
                        <span className="font-semibold text-white/90">Live Tech News</span>
                    </div>
                    <button
                        onClick={() => refetch()}
                        className={cn(
                            "p-1.5 hover:bg-white/10 rounded-full transition-colors text-white/50 hover:text-white",
                            isFetching && "animate-spin"
                        )}
                        title="Refresh Feed"
                        aria-label="Refresh news feed"
                    >
                        <RefreshCcw className="h-3.5 w-3.5" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 scrollbar-hide relative z-10">
                    {loading ? (
                        <div className="space-y-4">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="animate-pulse flex flex-col gap-2">
                                    <div className="h-4 bg-white/10 rounded w-3/4" />
                                    <div className="h-3 bg-white/5 rounded w-1/2" />
                                </div>
                            ))}
                        </div>
                    ) : error ? (
                        <div className="text-white/60 text-sm text-center py-8">
                            Failed to load news.
                        </div>
                    ) : (
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            animate="show"
                            className="space-y-4"
                        >
                            {news.map(item => (
                                <motion.div
                                    key={item.id}
                                    variants={itemVariants}
                                    className="group/item border-b border-white/5 pb-4 last:border-0 last:pb-0"
                                >
                                    <a
                                        href={item.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="block"
                                        aria-label={`Read article: ${item.title}`}
                                    >
                                        <h4 className="text-white/90 font-medium mb-1.5 text-sm group-hover/item:text-white transition-colors leading-snug">
                                            {item.title}
                                        </h4>
                                        <div className="flex items-center justify-between text-xs text-white/40 group-hover/item:text-white/60 transition-colors">
                                            <span>{item.source}</span>
                                            <span>{item.time}</span>
                                        </div>
                                    </a>
                                </motion.div>
                            ))}
                        </motion.div>
                    )}
                </div>
            </motion.div>
        </motion.div>
    );
};
