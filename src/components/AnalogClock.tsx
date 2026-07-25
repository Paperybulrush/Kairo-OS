import React, { useEffect, useState } from 'react';

interface AnalogClockProps {
  remainingSeconds: number;
  totalSeconds: number;
  isRunning: boolean;
  size?: number; // size in px, default 180
  label?: string; // e.g. "t - 55 minutes"
  onClick?: () => void;
  interactive?: boolean;
}

export const AnalogClock: React.FC<AnalogClockProps> = ({
  remainingSeconds,
  totalSeconds,
  isRunning,
  size = 200,
  label,
  onClick,
  interactive = true,
}) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const seconds = time.getSeconds();
  const minutes = time.getMinutes() + seconds / 60;
  const hours = (time.getHours() % 12) + minutes / 60;

  const secondDeg = seconds * 6; // 360 / 60
  const minuteDeg = minutes * 6; // 360 / 60
  const hourDeg = hours * 30; // 360 / 12

  // Progress arc calculation for timer countdown
  const progressRatio = totalSeconds > 0 ? Math.max(0, remainingSeconds / totalSeconds) : 1;
  const strokeWidth = 5;
  const radius = (size / 2) - strokeWidth - 4;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progressRatio);

  const formattedRemaining = () => {
    if (label) return label;
    const mins = Math.floor(remainingSeconds / 60);
    const secs = remainingSeconds % 60;
    if (mins >= 60) {
      const hrs = Math.floor(mins / 60);
      const remMins = mins % 60;
      return `t - ${hrs}h ${remMins}m`;
    }
    return `t - ${mins} minutes ${secs > 0 ? `${secs}s` : ''}`;
  };

  return (
    <div
      onClick={onClick}
      className={`relative flex flex-col items-center justify-center select-none ${
        interactive ? 'cursor-pointer hover:scale-[1.02] transition-transform duration-200 group' : ''
      }`}
      style={{ width: size, height: size + 28 }}
    >
      <div
        className="relative flex items-center justify-center rounded-full bg-[#0f1015] border border-[#23252a] shadow-inner group-hover:border-[#5e6ad2]/50 transition-colors"
        style={{ width: size, height: size }}
      >
        {/* SVG Progress Arc & Clock Ticks */}
        <svg
          width={size}
          height={size}
          className="absolute inset-0 transform -rotate-90"
        >
          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#1f222a"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Timer Progress Ring */}
          {totalSeconds > 0 && (
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke="#5e6ad2"
              strokeWidth={strokeWidth}
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-linear"
            />
          )}

          {/* Clock face ticks */}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const tickR1 = radius - 8;
            const tickR2 = radius - (i % 3 === 0 ? 14 : 10);
            const x1 = size / 2 + tickR1 * Math.cos(angle);
            const y1 = size / 2 + tickR1 * Math.sin(angle);
            const x2 = size / 2 + tickR2 * Math.cos(angle);
            const y2 = size / 2 + tickR2 * Math.sin(angle);

            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={i % 3 === 0 ? '#d0d6e0' : '#343842'}
                strokeWidth={i % 3 === 0 ? 2 : 1}
              />
            );
          })}
        </svg>

        {/* Clock Hands Container */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {/* Hour Hand */}
          <div
            className="absolute bg-[#f7f8f8] rounded-full origin-bottom transition-transform duration-500 ease-out"
            style={{
              width: size * 0.025,
              height: size * 0.24,
              bottom: '50%',
              transform: `rotate(${hourDeg}deg)`,
            }}
          />

          {/* Minute Hand */}
          <div
            className="absolute bg-[#8a8f98] rounded-full origin-bottom transition-transform duration-500 ease-out"
            style={{
              width: size * 0.018,
              height: size * 0.35,
              bottom: '50%',
              transform: `rotate(${minuteDeg}deg)`,
            }}
          />

          {/* Second Hand */}
          <div
            className="absolute bg-[#5e6ad2] rounded-full origin-bottom"
            style={{
              width: size * 0.012,
              height: size * 0.40,
              bottom: '50%',
              transform: `rotate(${secondDeg}deg)`,
            }}
          />

          {/* Center Pin */}
          <div
            className="absolute rounded-full bg-[#5e6ad2] border-2 border-[#0f1015]"
            style={{ width: size * 0.06, height: size * 0.06 }}
          />
        </div>

        {/* Live Running Pulse Dot */}
        {isRunning && (
          <div className="absolute top-3 right-3 flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#5e6ad2] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#5e6ad2]"></span>
            </span>
          </div>
        )}
      </div>

      {/* Timer / Clock Label under clock as drawn in Excalidraw ("t - 55 minutes") */}
      <div className="mt-2 text-center">
        <span className="font-mono-code text-xs md:text-sm tracking-tight text-[#d0d6e0] bg-[#16181d] px-2.5 py-1 rounded-md border border-[#23252a] shadow-xs group-hover:border-[#5e6ad2]/40 transition-colors">
          {formattedRemaining()}
        </span>
      </div>
    </div>
  );
};
