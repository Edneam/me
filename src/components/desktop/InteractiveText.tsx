import React, { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

interface InteractiveTextProps {
  text: string;
  className?: string;
}

// Configuration for the effect
const MAX_WEIGHT = 900;
const MIN_WEIGHT = 300;
const AFFECT_RADIUS = 100; // The radius in pixels around the cursor where the effect is active
const LIFT_AMOUNT = 10; // Max pixels to lift characters

// HSL color values from index.css for interpolation
// .dark --foreground: 210 40% 96%;
// New accent color will be a brighter, whiter shade
const FOREGROUND_HSL = { h: 210, s: 40, l: 96 };
const ACCENT_HSL = { h: 210, s: 15, l: 100 }; // Changed from purple to a bright, near-white grey

export const InteractiveText: React.FC<InteractiveTextProps> = ({ text, className }) => {
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [charStyles, setCharStyles] = useState<React.CSSProperties[]>([]);
  const animationFrameRef = useRef<number>();

  // Initialize styles
  useEffect(() => {
    charRefs.current = charRefs.current.slice(0, text.length);
    const initialStyles = text.split('').map(() => ({
      fontVariationSettings: `'wght' ${MIN_WEIGHT}`,
      transform: 'translateY(0px)',
      color: `hsl(${FOREGROUND_HSL.h}, ${FOREGROUND_HSL.s}%, ${FOREGROUND_HSL.l}%)`,
      transition: 'font-variation-settings 0.2s ease-out, color 0.2s ease-out, transform 0.2s ease-out',
    }));
    setCharStyles(initialStyles);
  }, [text]);

  // Main effect for handling mouse movement
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }

      animationFrameRef.current = requestAnimationFrame(() => {
        const mouseX = e.clientX;
        const mouseY = e.clientY;

        const newStyles = charRefs.current.map((ref) => {
          if (!ref) {
            return {
              fontVariationSettings: `'wght' ${MIN_WEIGHT}`,
              transform: 'translateY(0px)',
              color: `hsl(${FOREGROUND_HSL.h}, ${FOREGROUND_HSL.s}%, ${FOREGROUND_HSL.l}%)`,
            };
          }

          const rect = ref.getBoundingClientRect();
          const charCenterX = rect.left + rect.width / 2;
          const charCenterY = rect.top + rect.height / 2;

          const distance = Math.sqrt(
            Math.pow(mouseX - charCenterX, 2) + Math.pow(mouseY - charCenterY, 2)
          );

          const proximity = Math.max(0, 1 - distance / AFFECT_RADIUS);
          const easedProximity = proximity * proximity; // Use an easing function for a nicer falloff

          // Interpolate font weight
          const weight = MIN_WEIGHT + (MAX_WEIGHT - MIN_WEIGHT) * easedProximity;
          
          // Interpolate vertical lift
          const lift = -LIFT_AMOUNT * easedProximity;

          // Interpolate color
          const h = FOREGROUND_HSL.h + (ACCENT_HSL.h - FOREGROUND_HSL.h) * easedProximity;
          const s = FOREGROUND_HSL.s + (ACCENT_HSL.s - FOREGROUND_HSL.s) * easedProximity;
          const l = FOREGROUND_HSL.l + (ACCENT_HSL.l - FOREGROUND_HSL.l) * easedProximity;
          const color = `hsl(${h}, ${s}%, ${l}%)`;
          
          return {
            fontVariationSettings: `'wght' ${Math.round(weight)}`,
            transform: `translateY(${lift}px)`,
            color: color,
            transition: 'font-variation-settings 0.2s ease-out, color 0.2s ease-out, transform 0.2s ease-out',
          };
        });

        setCharStyles(newStyles);
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []); // Removed `text` dependency as it's handled in another effect

  return (
    <div className={cn("flex justify-center", className)}>
      {text.split('').map((char, index) => (
        <span
          key={index}
          ref={(el) => (charRefs.current[index] = el)}
          style={charStyles[index]}
          className="cursor-default"
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </div>
  );
};