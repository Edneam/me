import { useState, useEffect } from 'react';
import { TourBadge } from '@/components/desktop/TourBadge';

interface TopBarProps {
  onOpen: (id: string) => void;
}

export const TopBar = ({ onOpen }: TopBarProps) => {
  const [currentTime, setCurrentTime] = useState('');
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const dateString = now.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
      setCurrentTime(timeString);
      setCurrentDate(dateString);
    };
    updateDateTime();
    const intervalId = setInterval(updateDateTime, 1000);
    return () => clearInterval(intervalId);
  }, []);

  const menuItems = [
    { label: 'About', action: () => onOpen('about') },
    { label: 'Projects', action: () => onOpen('projects') },
    { label: 'Resume', action: () => onOpen('resume') },
    { label: 'Contact', action: () => onOpen('socials') },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-[70]">
      <div className="w-full bg-white/10 backdrop-blur-2xl border-b border-white/20 px-4 h-9 flex items-center justify-between">
        <div className="flex items-center gap-4 text-sm">
          <img src="/app.ico" alt="Logo" className="h-4 w-4" />
          {menuItems.map((item) => (
            <button key={item.label} onClick={item.action} className="font-semibold text-foreground/90 hover:text-foreground transition-colors">
              {item.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-4 text-sm text-foreground/90">
          <TourBadge />
          <img src="/wifi.ico" alt="WiFi Status" className="h-5 w-5" />
          <img src="/bat.ico" alt="Battery Status" className="h-5 w-5" />
          <button aria-label="Control Center" className="hover:opacity-80 transition-opacity">
            <img src="/control.ico" alt="" className="h-5 w-5" />
          </button>
          <span>{currentDate} {currentTime}</span>
        </div>
      </div>
    </header>
  );
};