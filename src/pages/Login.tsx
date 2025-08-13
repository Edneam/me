import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2, ArrowRight } from 'lucide-react';

interface LoginPageProps {
  onLogin: () => void;
}

export const LoginPage = ({ onLogin }: LoginPageProps) => {
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLoginAttempt = () => {
    if (isLoading) return;
    setIsLoading(true);
    setTimeout(() => {
      onLogin();
    }, 1000);
  };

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
      <div className="relative z-10 flex flex-col items-center text-center text-white animate-enter">
        <img
          src="/lovable-uploads/9859c055-06d2-4bb2-941b-8394087f1d3b.png"
          alt="Profile"
          className="h-28 w-28 rounded-full border-4 border-white/50 shadow-2xl mb-4"
        />
        <h1 className="text-3xl font-semibold">Chethas Dileep</h1>
        <p className="text-sm text-white/80 mb-6">Enter password to continue</p>
        
        <form onSubmit={(e) => { e.preventDefault(); handleLoginAttempt(); }} className="w-64">
          <div className="relative">
            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-white/10 border-white/20 text-white placeholder:text-white/50 rounded-full h-12 pl-6 pr-14"
              autoFocus
            />
            <Button 
              type="submit"
              size="icon"
              className="absolute top-1/2 -translate-y-1/2 right-2 rounded-full bg-white/20 hover:bg-white/30"
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <ArrowRight className="h-5 w-5" />
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};