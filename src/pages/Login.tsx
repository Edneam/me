import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

interface LoginPageProps {
  onLogin: () => void;
}

export const LoginPage = ({ onLogin }: LoginPageProps) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleLoginAttempt = () => {
    if (isLoading) return; // Prevent multiple clicks
    setIsLoading(true);
    // Simulate a delay for a nice transition
    setTimeout(() => {
      onLogin();
    }, 1000);
  };

  // Allow pressing Enter key anywhere to log in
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
    <div className="min-h-screen w-full flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: "url(/wallpaper.png)" }}>
      <div className="absolute inset-0 bg-black/20 backdrop-blur-2xl" />
      <div className="relative z-10 flex flex-col items-center text-center text-white animate-fade-in">
        <img
          src="/lovable-uploads/9859c055-06d2-4bb2-941b-8394087f1d3b.png"
          alt="Profile"
          className="h-28 w-28 rounded-full border-4 border-white/50 shadow-2xl mb-4"
        />
        <h1 className="text-3xl font-semibold">Chethas Dileep</h1>
        <p className="text-sm text-white/80 mb-6">Click the button or press Enter to continue</p>
        
        <Button 
          onClick={handleLoginAttempt} 
          className="mt-4 bg-transparent hover:bg-white/10 border border-white/20"
          disabled={isLoading}
          size="lg"
        >
          {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Enter'}
        </Button>
      </div>
    </div>
  );
};