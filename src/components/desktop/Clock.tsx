import { useState, useEffect } from 'react';

export const Clock = () => {
  const [date, setDate] = useState(new Date());

  useEffect(() => {
    // Update the time every 30 seconds.
    const timer = setInterval(() => {
      setDate(new Date());
    }, 1000 * 30);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <span>
      {date.toLocaleTimeString([], {
        hour: 'numeric',
        minute: '2-digit',
      })}
    </span>
  );
};