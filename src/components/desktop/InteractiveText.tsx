import React, { useRef, useEffect } from 'react';
import { cn } from "@/lib/utils";
import { motion, useMotionValue, useSpring, useTransform, MotionValue } from 'framer-motion';

interface InteractiveTextProps {
  text: string;
  className?: string;
}

// Configuration
const AFFECT_RADIUS = 150; // Increased radius for smoother feel
const MAX_WEIGHT = 900;
const MIN_WEIGHT = 300;
const LIFT_AMOUNT = 15; // Slightly more lift

// Colors
const FOREGROUND_HSL = { h: 210, s: 40, l: 96 };
const ACCENT_HSL = { h: 210, s: 15, l: 75 };

interface CharacterProps {
  char: string;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}

/**
 * Individual character component with interactive physics-based animations
 * Characters respond to mouse proximity with weight, lift, and color changes
 * @param char - Single character to render
 * @param mouseX - Motion value tracking mouse X position
 * @param mouseY - Motion value tracking mouse Y position
 */
const Character: React.FC<CharacterProps> = ({ char, mouseX, mouseY }) => {
  const ref = useRef<HTMLSpanElement>(null);

  // useSpring configuration for smooth physics
  const springConfig = { damping: 15, stiffness: 200, mass: 0.5 };

  const distance = useTransform<number, number>([mouseX, mouseY], ([x, y]) => {
    if (!ref.current) return AFFECT_RADIUS;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    return Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2));
  });

  // Map distance to weight (closer = heavier)
  const weightInput = useTransform(distance, [0, AFFECT_RADIUS], [MAX_WEIGHT, MIN_WEIGHT]);
  const weight = useSpring(weightInput, springConfig);

  // Map distance to lift (closer = higher)
  const liftInput = useTransform(distance, [0, AFFECT_RADIUS], [-LIFT_AMOUNT, 0]);
  const y = useSpring(liftInput, springConfig);

  // Map distance to color
  const colorH = useTransform(distance, [0, AFFECT_RADIUS], [ACCENT_HSL.h, FOREGROUND_HSL.h]);
  const colorS = useTransform(distance, [0, AFFECT_RADIUS], [ACCENT_HSL.s, FOREGROUND_HSL.s]);
  const colorL = useTransform(distance, [0, AFFECT_RADIUS], [ACCENT_HSL.l, FOREGROUND_HSL.l]);

  // Smooth color transitions
  const smoothH = useSpring(colorH, springConfig);
  const smoothS = useSpring(colorS, springConfig);
  const smoothL = useSpring(colorL, springConfig);

  const color = useTransform(
    [smoothH, smoothS, smoothL],
    ([h, s, l]) => `hsl(${h}, ${s}%, ${l}%)`
  );

  return (
    <motion.span
      ref={ref}
      style={{
        fontWeight: weight,
        y,
        color,
        display: 'inline-block',
      }}
      className="cursor-default"
    >
      {char === ' ' ? '\u00A0' : char}
    </motion.span>
  );
};

/**
 * Interactive text component with mouse-proximity based character animations
 * Each character animates independently based on distance from mouse cursor
 * @param text - String to render with interactive effects
 * @param className - Optional additional CSS classes
 */
export const InteractiveText: React.FC<InteractiveTextProps> = ({ text, className }) => {
  const mouseX = useMotionValue(Infinity);
  const mouseY = useMotionValue(Infinity);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseLeave = () => {
      mouseX.set(Infinity);
      mouseY.set(Infinity);
    }

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [mouseX, mouseY]);

  return (
    <div className={cn("flex justify-center flex-wrap pointer-events-none", className)}>
      <div className="pointer-events-auto flex">
        {text.split('').map((char, index) => (
          <Character key={index} char={char} mouseX={mouseX} mouseY={mouseY} />
        ))}
      </div>
    </div>
  );
};