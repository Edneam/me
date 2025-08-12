import React from 'react';
import { cn } from '@/lib/utils';

interface InteractiveTextProps {
  text: string;
  className?: string;
  charClassName?: string;
}

export const InteractiveText: React.FC<InteractiveTextProps> = ({ text, className, charClassName }) => {
  return (
    <div className={cn("flex justify-center", className)}>
      {text.split('').map((char, index) => (
        <span
          key={index}
          className={cn(
            "transition-all duration-200 ease-out cursor-default",
            charClassName
          )}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </div>
  );
};