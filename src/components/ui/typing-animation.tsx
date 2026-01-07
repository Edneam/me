import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface TypingAnimationProps {
    text: string;
    className?: string;
    speed?: number;
    startDelay?: number;
}

export const TypingAnimation = ({
    text,
    className,
    speed = 30,
    startDelay = 0
}: TypingAnimationProps) => {
    const [displayedText, setDisplayedText] = useState('');
    const [started, setStarted] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setStarted(true);
        }, startDelay);
        return () => clearTimeout(timer);
    }, [startDelay]);

    useEffect(() => {
        if (!started) return;

        let currentIndex = 0;
        const intervalId = setInterval(() => {
            if (currentIndex <= text.length) {
                setDisplayedText(text.slice(0, currentIndex));
                currentIndex++;
            } else {
                clearInterval(intervalId);
            }
        }, speed);

        return () => clearInterval(intervalId);
    }, [text, speed, started]);

    return (
        <span className={cn("inline-block", className)}>
            {displayedText}
            <span className="animate-pulse inline-block w-[2px] h-[1em] bg-primary ml-1 align-middle opacity-70" />
        </span>
    );
};
