import React, { useState, useEffect, useCallback, useRef } from 'react';
import type { TimeLeft } from '../types';

// Helper component for displaying a single time unit (e.g., Days, Hours)
// Defined outside the main component to prevent re-creation on every render.
interface TimeCardProps {
  value: number;
  label: string;
  isLast?: boolean;
}

const TimeCard: React.FC<TimeCardProps> = ({ value, label, isLast = false }) => {
  const formattedValue = String(value).padStart(2, '0');
  
  // The background color logic is slightly different for the reveal effect.
  // The container will handle the gradient, and the cards will have their own backgrounds.
  const cardBgColor = isLast ? 'bg-white' : 'bg-slate-700';
  const numberColor = isLast ? 'text-slate-700' : 'text-white';
  const labelColor = isLast ? 'text-slate-500' : 'text-slate-400';

  return (
    <div className={`flex flex-col items-center justify-center min-w-[70px] sm:min-w-[100px] flex-1 ${cardBgColor} p-2 sm:p-4`}>
      <span className={`text-5xl sm:text-6xl md:text-8xl font-bold tracking-tight ${numberColor}`}>
        {formattedValue}
      </span>
      <span className={`text-[10px] sm:text-xs font-semibold tracking-widest uppercase mt-1 ${labelColor}`}>
        {label}
      </span>
    </div>
  );
};


interface CountdownProps {
  targetDate: string;
}

const Countdown: React.FC<CountdownProps> = ({ targetDate }) => {
  const countdownRef = useRef<HTMLDivElement>(null);
  const [revealProgress, setRevealProgress] = useState(0);

  const calculateTimeLeft = useCallback((): TimeLeft => {
    const difference = +new Date(targetDate) - +new Date();
    let timeLeft: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  }, [targetDate]);

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [calculateTimeLeft]);

  useEffect(() => {
    const handleScroll = () => {
      if (!countdownRef.current) return;

      const { top } = countdownRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Calculate the progress of the reveal effect.
      // The effect starts when the component's top reaches the bottom of the viewport
      // and completes when it reaches 25% from the top of the viewport.
      const effectZone = windowHeight * 0.75;
      const progress = 1 - (top - (windowHeight * 0.25)) / effectZone;
      
      // Clamp the progress value between 0 and 1
      const clampedProgress = Math.max(0, Math.min(1, progress));
      
      setRevealProgress(clampedProgress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Run on mount to set initial state

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Calculate the width of the gradient panel based on scroll progress.
  // It transitions from 100% width to 33.3% (w-1/3) as the user scrolls.
  const gradientWidth = 100 - revealProgress * (100 - (100 / 3));

  return (
    <div ref={countdownRef} className="font-sans shadow-2xl rounded-xl overflow-hidden flex w-full">
      <div
        className="hidden md:flex flex-col justify-center items-start p-8 bg-gradient-to-r from-[rgb(14,8,254)] to-slate-700"
        style={{ 
          width: `${gradientWidth}%`,
          transition: 'width 0.2s ease-out',
        }}
      >
        <div className="min-w-[150px]">
          <h2 className="text-sm font-bold text-white uppercase tracking-widest">NOS VEMOS EN</h2>
          <div className="w-1/2 mt-2 border-t border-white/50"></div>
        </div>
      </div>
      <div className="flex flex-1 overflow-hidden">
        <TimeCard value={timeLeft.days} label="Días" />
        <TimeCard value={timeLeft.hours} label="Horas" />
        <TimeCard value={timeLeft.minutes} label="Minutos" />
        <TimeCard value={timeLeft.seconds} label="Segundos" isLast={true} />
      </div>
    </div>
  );
};

export default Countdown;