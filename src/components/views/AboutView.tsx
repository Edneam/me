import { motion, useInView, useMotionValue, useSpring, animate } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { TypingAnimation } from '@/components/ui/typing-animation';

interface AboutViewProps {
    onNavigate?: (view: string) => void;
}

// Animated counter hook
function useAnimatedCounter(target: number, duration: number = 2) {
    const ref = useRef<HTMLSpanElement>(null);
    const motionValue = useMotionValue(0);
    const springValue = useSpring(motionValue, { duration: duration * 1000 });
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (isInView) {
            animate(motionValue, target, { duration });
        }
    }, [isInView, motionValue, target, duration]);

    useEffect(() => {
        springValue.on('change', (latest) => {
            if (ref.current) {
                ref.current.textContent = Math.round(latest).toString();
            }
        });
    }, [springValue]);

    return ref;
}

export const AboutView = ({ onNavigate }: AboutViewProps) => {
    const projectsRef = useAnimatedCounter(5);
    const toolsRef = useAnimatedCounter(3);
    const certsRef = useAnimatedCounter(2);

    return (
        <div className="p-6 h-full overflow-y-auto">
            {/* Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">

                {/* Card 1: Large Intro - Spans 2 columns */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="md:col-span-2 bg-black/20 backdrop-blur-2xl border border-white/10 rounded-xl p-8 hover:border-white/20 transition-colors relative overflow-hidden"
                >
                    {/* Glass reflection */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />

                    <div className="relative z-10">
                        <h2 className="text-3xl font-bold mb-6 text-white/90">About Me</h2>
                        <div className="text-white/80 leading-relaxed text-lg">
                            <TypingAnimation
                                text="I'm Chethas—a cybersecurity professional who believes the best defense is understanding how attacks work. From crafting custom pentesting tools to analyzing real-world vulnerabilities, I thrive on the challenge of outsmarting threats. With certifications in Google Cybersecurity and hands-on experience in network security, I bridge the gap between technical expertise and clear communication. My goal? Help organizations stay one step ahead of cyber threats."
                                speed={20}
                                startDelay={300}
                            />
                        </div>
                    </div>
                </motion.div>

                {/* Card 2: Stats */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-xl p-8 hover:border-white/20 transition-all relative overflow-hidden group flex flex-col justify-center"
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />

                    <div className="relative z-10">
                        <h3 className="text-xl font-semibold mb-6 text-white/90">By The Numbers</h3>
                        <div className="space-y-6">
                            <div>
                                <div className="flex items-baseline gap-2">
                                    <span ref={projectsRef} className="text-5xl font-bold text-white">0</span>
                                    <span className="text-white/60 text-2xl">+</span>
                                </div>
                                <p className="text-base text-white/50 mt-1">Projects Built</p>
                            </div>

                            <div>
                                <div className="flex items-baseline gap-2">
                                    <span ref={toolsRef} className="text-5xl font-bold text-white">0</span>
                                </div>
                                <p className="text-base text-white/50 mt-1">Security Tools</p>
                            </div>

                            <div>
                                <div className="flex items-baseline gap-2">
                                    <span ref={certsRef} className="text-5xl font-bold text-white">0</span>
                                </div>
                                <p className="text-base text-white/50 mt-1">Certifications</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Card 3: Top Skills */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="bg-black/20 backdrop-blur-2xl border border-white/10 rounded-xl p-8 hover:border-white/20 transition-all relative overflow-hidden flex flex-col justify-center"
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />

                    <div className="relative z-10 w-full">
                        <h3 className="text-xl font-semibold mb-6 text-white/90">Core Skills</h3>
                        <div className="space-y-6">
                            {[
                                { name: 'Penetration Testing', level: 85 },
                                { name: 'Network Security', level: 80 },
                                { name: 'Vulnerability Analysis', level: 90 }
                            ].map((skill, idx) => (
                                <div key={skill.name}>
                                    <div className="flex justify-between mb-2">
                                        <span className="text-base text-white/80">{skill.name}</span>
                                        <span className="text-sm text-white/50">{skill.level}%</span>
                                    </div>
                                    <div className="h-2 bg-white/10 rounded-full overflow-hidden backdrop-blur-sm">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${skill.level}%` }}
                                            transition={{ duration: 1, delay: 0.5 + idx * 0.2, ease: "easeOut" }}
                                            className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>



                {/* Card 4: CTA Button - Spans 2 columns */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="md:col-span-2 bg-black/20 backdrop-blur-2xl border border-white/10 rounded-xl p-8 hover:border-white/20 transition-all relative overflow-hidden flex flex-col items-center justify-center min-h-[180px] group gap-4"
                >
                    {/* Glass reflection */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />

                    <div className="relative z-10 text-center">
                        <h3 className="text-xl text-white/90 font-light mb-1">Ready to explore?</h3>
                        <p className="text-sm text-white/50">Dive into my projects and case studies</p>
                    </div>

                    <motion.button
                        onClick={() => onNavigate?.('projects')}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="relative z-10 px-8 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-xl rounded-xl border border-white/20 text-white font-medium transition-all shadow-lg text-base flex items-center gap-2 group-hover:gap-3"
                    >
                        View Projects <span className="transition-all">→</span>
                    </motion.button>
                </motion.div>
            </div>
        </div>
    );
};
