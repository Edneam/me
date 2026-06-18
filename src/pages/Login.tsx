import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { PROFILE } from '@/config/profile';

interface LoginPageProps {
  onLogin: () => void;
}

export const LoginPage = ({ onLogin }: LoginPageProps) => {
  const [isLoading, setIsLoading] = useState(false);

  // 250ms feels intentional (theme-friendly), not a stall.
  const handleLoginAttempt = useCallback(() => {
    if (isLoading) return;
    setIsLoading(true);
    setTimeout(onLogin, 250);
  }, [isLoading, onLogin]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'Enter') handleLoginAttempt();
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleLoginAttempt]);

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: 'url(/wallpaper.webp)' }}
    >
      <div className="absolute inset-0 bg-black/20 backdrop-blur-2xl" />
      <div className="relative z-10 flex flex-col items-center text-center text-white animate-enter">
        <img
          src="/img3.webp"
          alt={PROFILE.name}
          loading="eager"
          decoding="async"
          className="h-28 w-28 rounded-full border-4 border-white/50 shadow-2xl mb-4 object-cover"
        />
        <h1 className="text-3xl font-semibold">{PROFILE.name}</h1>
        <p className="text-sm text-white/80 mb-6">Press Enter to continue</p>

        <Button
          onClick={handleLoginAttempt}
          className="mt-4 bg-white/10 hover:bg-white/20 text-white rounded-full h-12 px-8"
          disabled={isLoading}
        >
          {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Enter'}
        </Button>
      </div>
    </div>
  );
};
