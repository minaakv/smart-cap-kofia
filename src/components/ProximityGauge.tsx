import React from 'react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

interface ProximityGaugeProps {
  distance: number; // 20 to 200
  className?: string;
}

export const ProximityGauge: React.FC<ProximityGaugeProps> = ({ distance, className }) => {
  const min = 20;
  const max = 200;
  const normalizedDistance = Math.min(Math.max(distance, min), max);
  const percentage = ((normalizedDistance - min) / (max - min)) * 100;
  
  // SVG path for semi-circle: M 10,100 A 90,90 0 0 1 190,100
  // Radius 90, center (100, 100)
  const radius = 80;
  const circumference = Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const getStatusColor = () => {
    if (distance < 50) return 'text-critical';
    if (distance < 100) return 'text-warning';
    return 'text-safe';
  };

  const getStrokeColor = () => {
    if (distance < 50) return '#EF4444';
    if (distance < 100) return '#F59E0B';
    return '#10B981';
  };

  return (
    <div className={cn("relative flex flex-col items-center justify-center", className)}>
      <svg viewBox="0 0 200 120" className="w-full max-w-[300px]">
        {/* Background track */}
        <path
          d="M 20,100 A 80,80 0 0 1 180,100"
          fill="none"
          stroke="#27272a"
          strokeWidth="12"
          strokeLinecap="round"
        />
        {/* Progress arc */}
        <motion.path
          d="M 20,100 A 80,80 0 0 1 180,100"
          fill="none"
          stroke={getStrokeColor()}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ type: "spring", stiffness: 60, damping: 15 }}
        />
      </svg>
      
      <div className="absolute bottom-4 flex flex-col items-center">
        <motion.span 
          key={distance}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className={cn("text-5xl font-mono font-bold tracking-tighter", getStatusColor())}
        >
          {Math.round(distance)}
        </motion.span>
        <span className="text-zinc-500 text-xs uppercase tracking-widest font-medium">Centimeters</span>
      </div>
    </div>
  );
};
