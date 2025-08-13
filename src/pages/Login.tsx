import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LoginPageProps {
  onLogin: () => void;
}

export const LoginPage = ({ onLogin }: LoginPageProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const displacementMapRef = useRef<SVGFEDisplacementMapElement | null>(null);

  useEffect(() => {
    const el = document.querySelector('#liquid-glass-filter feDisplacementMap');
    if (el) {
      displacementMapRef.current = el as SVGFEDisplacementMapElement;
    }
  }, []);

  const handleLoginAttempt = () => {
    if (isLoading) return;
    setIsLoading(true);
    setTimeout(() => {
      onLogin();
    }, 1000);
  };

  useEffect(() => {
    if (isLoading && displacementMapRef.current) {
      let start: number | null = null;
      const duration = 1000;

      const animate = (timestamp: number) => {
        if (!start) start = timestamp;
        const progress = timestamp - start;
        
        const scale = Math.min((progress / duration) * 50, 50);
        
        displacementMapRef.current?.setAttribute('scale', String(scale));

        if (progress < duration) {
          requestAnimationFrame(animate);
        } else {
          displacementMapRef.current?.setAttribute('scale', '0');
        }
      };
      requestAnimationFrame(animate);
    }
  }, [isLoading]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        handleLoginAttempt();
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoading]);

  return (
    <div 
      className={cn(
        "min-h-screen w-full flex items-center justify-center bg-cover bg-center",
        isLoading && "liquid-effect"
      )} 
      style={{ backgroundImage: "url(/wallpaper.png)" }}
    >
      <div className="absolute inset-0 bg-black/20 backdrop-blur-2xl" />
      <div className={cn(
        "relative z-10 flex flex-col items-center text-center text-white transition-opacity duration-500",
        isLoading ? "opacity-0" : "opacity-100 animate-enter"
      )}>
        <img
          src="/lovable-uploads/9859c055-06d2-4bb2-941b-8394087f1d3b.png"
          alt="Profile"
          className="h-28 w-28 rounded-full border-4 border-white/50 shadow-2xl mb-4"
        />
        <h1 className="text-3xl font-semibold">Chethas Dileep</h1>
        <p className="text-sm text-white/80 mb-6">Press Enter to continue</p>
        
        <Button 
          onClick={handleLoginAttempt}
          className="mt-4 bg-white/10 hover:bg-white/20 text-white rounded-full h-12 px-8"
          disabled={isLoading}
        >
          {isLoading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            'Enter'
          )}
        </Button>
      </div>
    </div>
  );
};