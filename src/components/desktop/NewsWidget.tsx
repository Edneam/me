import { useState, useEffect } from "react";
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
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    show: { opacity: 1, x: 0 }
};

// Security-related keywords to filter stories
const SECURITY_KEYWORDS = [
    'security', 'vulnerability', 'breach', 'hack', 'exploit',
    'malware', 'ransomware', 'encryption', 'privacy', 'cyber',
    'attack', 'threat', 'zero-day', 'data leak', 'pentesting',
    'authentication', 'firewall', 'nsa', 'fbi', 'cve'
];

/**
 * Formats a Unix timestamp into a human-readable time-ago string
 * @param timestamp - Unix timestamp in seconds
 * @returns Formatted string like "5m ago", "2h ago", "3d ago"
 */
const formatTimeAgo = (timestamp: number): string => {
    const now = Date.now() / 1000;
    const diff = now - timestamp;

    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
};

/**
 * Checks if a story title contains security-related keywords
 * @param title - Story title to check
 * @returns true if title contains security keywords, false otherwise
 */
const isSecurityRelated = (title: string): boolean => {
    const lowerTitle = title.toLowerCase();
    return SECURITY_KEYWORDS.some(keyword => lowerTitle.includes(keyword));
};

export const NewsWidget = () => {
    const [news, setNews] = useState<NewsItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchNews = async (signal?: AbortSignal) => {
        setLoading(true);
        setError(null);

        try {
            // Fetch top stories from Hacker News
            const topStoriesRes = await fetch('https://hacker-news.firebaseio.com/v0/topstories.json', { signal });
            const topStoryIds: number[] = await topStoriesRes.json();

            // Batch fetch in chunks of 5 to avoid overwhelming the API
            const BATCH_SIZE = 5;
            const TOTAL_STORIES = 30;
            const stories: HNStory[] = [];

            for (let i = 0; i < TOTAL_STORIES && i < topStoryIds.length; i += BATCH_SIZE) {
                const chunk = topStoryIds.slice(i, i + BATCH_SIZE);
                const storyPromises = chunk.map(async (id) => {
                    const res = await fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`, { signal });
                    return res.json() as Promise<HNStory>;
                });
                const chunkResults = await Promise.all(storyPromises);
                stories.push(...chunkResults);
            }

            // Filter for security-related stories
            const securityNews = stories
                .filter(story => story && story.title && isSecurityRelated(story.title))
                .map(story => ({
                    id: story.id,
                    title: story.title,
                    source: "Hacker News",
                    time: formatTimeAgo(story.time),
                    timestamp: story.time,
                    url: story.url || `https://news.ycombinator.com/item?id=${story.id}`
                }));

            // Get general tech news as backup
            const generalNews = stories
                .filter(story => story && story.title)
                .map(story => ({
                    id: story.id,
                    title: story.title,
                    source: "Hacker News",
                    time: formatTimeAgo(story.time),
                    timestamp: story.time,
                    url: story.url || `https://news.ycombinator.com/item?id=${story.id}`
                }));

            // Mix: prioritize security news, but fill up to 20 with general tech news
            const combinedNews = [
                ...securityNews,
                ...generalNews.filter(item => !securityNews.find(s => s.id === item.id))
            ];

            // Sort by timestamp (most recent first) and take top 20
            const finalNews = combinedNews
                .sort((a, b) => b.timestamp - a.timestamp)
                .slice(0, 20)
                .map(({ timestamp, ...rest }) => rest); // Remove timestamp from final output

            setNews(finalNews);
            setLoading(false);
        } catch (err) {
            setError('Failed to load news');
            setLoading(false);

            // Show fallback mock data on error
            setNews([
                { id: 1, title: "Unable to fetch live news - using fallback", source: "Local", time: "now", url: "#" },
            ]);
        }
    };

    useEffect(() => {
        const controller = new AbortController();
        fetchNews(controller.signal);
        return () => controller.abort();
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
            className="absolute top-[290px] right-12 w-[350px] h-[500px] z-0 pointer-events-auto"
        >
            <motion.div
                whileHover={{ scale: 1.01 }}
                className="h-full w-full bg-black/20 backdrop-blur-2xl border border-white/10 rounded-xl shadow-glass flex flex-col overflow-hidden transition-all hover:border-white/20 hover:bg-black/30 group relative"
            >
                {/* Glass reflection */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />

                {/* Header */}
                <div className="p-4 border-b border-white/5 flex items-center justify-between relative z-10">
                    <div className="flex items-center gap-2">
                        <Newspaper className="h-4 w-4 text-white/80" />
                        <span className="font-semibold text-white/90">Live Tech News</span>
                    </div>
                    <button
                        onClick={() => fetchNews()}
                        className={cn("p-1.5 hover:bg-white/10 rounded-full transition-colors text-white/50 hover:text-white", loading && "animate-spin")}
                        title="Refresh Feed"
                        aria-label="Refresh news feed"
                    >
                        <RefreshCcw className="h-3.5 w-3.5" />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-4 scrollbar-hide relative z-10">
                    {loading ? (
                        <div className="space-y-4">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="animate-pulse flex flex-col gap-2">
                                    <div className="h-4 bg-white/10 rounded w-3/4"></div>
                                    <div className="h-3 bg-white/5 rounded w-1/2"></div>
                                </div>
                            ))}
                        </div>
                    ) : error ? (
                        <div className="text-white/60 text-sm text-center py-8">
                            {error}
                        </div>
                    ) : (
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            animate="show"
                            className="space-y-4"
                        >
                            {news.map((item) => (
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
