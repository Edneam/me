import React, { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

interface InteractiveTextProps {
  text: string;
  className?: string;
  useAccentColor?: boolean;
}

// Configuration for the effect
const MAX_WEIGHT = 900;
const MIN_WEIGHT = 300;
const AFFECT_RADIUS = 150; // The radius in pixels around the cursor where the effect is active

export const InteractiveText: React.FC<InteractiveTextProps> = ({ text, className, useAccentColor = false }) => {
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [charStyles, setCharStyles] = useState<React.CSSProperties[]>([]);
  const [accentColor, setAccentColor] = useState('');

  // Effect to grab the CSS variable for the accent color once on mount
  useEffect(() => {
    if (useAccentColor) {
      const color = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
      setAccentColor(`hsl(${color})`);
    }
  }, [useAccentColor]);

  // Main effect for handling mouse movement
  useEffect(() => {
    // Initialize refs array for each character
    charRefs.current = charRefs.current.slice(0, text.length);
    
    // Set initial styles for all characters
    const initialStyles = text.split('').map(() => ({
      fontVariationSettings: `'wght' ${MIN_WEIGHT}`,
      color: 'inherit',
      transition: 'font-variation-settings 0.1s ease-out, color 0.1s ease-out',
    }));
    setCharStyles(initialStyles);

    const handleMouseMove = (e: MouseEvent) => {
      const mouseX = e.clientX;
      const mouseY = e.clientY;

      const newStyles = charRefs.current.map((ref) => {
        // Default style if the ref isn't available yet
        if (!ref) {
          return { fontVariationSettings: `'wght' ${MIN_WEIGHT}`, color: 'inherit' };
        }

        const rect = ref.getBoundingClientRect();
        const charCenterX = rect.left + rect.width / 2;
        const charCenterY = rect.top + rect.height / 2;

        // Calculate the distance from the mouse to the center of the character
        const distance = Math.sqrt(
          Math.pow(mouseX - charCenterX, 2) + Math.pow(mouseY - charCenterY, 2)
        );

        // Calculate proximity as a value from 0 to 1
        const proximity = Math.max(0, 1 - distance / AFFECT_RADIUS);

        // Map proximity to font weight
        const weight = MIN_WEIGHT + (MAX_WEIGHT - MIN_WEIGHT) * proximity;
        
        // Determine color based on proximity
        const color = useAccentColor && proximity > 0.5 ? accentColor : 'inherit';

        return {
          fontVariationSettings: `'wght' ${Math.round(weight)}`,
          color,
          transition: 'font-variation-settings 0.1s ease-out, color 0.1s ease-out',
        };
      });

      setCharStyles(newStyles);
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Cleanup the event listener when the component unmounts
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [text, useAccentColor, accentColor]);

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