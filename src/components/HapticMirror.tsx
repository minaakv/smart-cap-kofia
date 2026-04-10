import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { AlertCircle, ChevronLeft, ChevronRight, ArrowUp } from 'lucide-react';

interface HapticMirrorProps {
  distance: number;
  direction: 'left' | 'center' | 'right' | null;
  isActive: boolean;
}

export const HapticMirror: React.FC<HapticMirrorProps> = ({ distance, direction, isActive }) => {
  const isCritical = distance < 50;
  const isWarning = distance >= 50 && distance < 100;

  if (!isActive || !direction) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className={cn(
          "fixed inset-0 z-50 flex flex-col items-center justify-center p-6 pointer-events-none",
          isCritical ? "bg-critical/20" : isWarning ? "bg-warning/10" : "bg-safe/5"
        )}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className={cn(
            "glass-panel p-8 flex flex-col items-center gap-6 max-w-xs w-full text-center border-2",
            isCritical ? "border-critical critical-glow" : isWarning ? "border-warning" : "border-safe"
          )}
        >
          <div className="relative">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 1 }}
              className={cn(
                "p-4 rounded-full",
                isCritical ? "bg-critical/20" : isWarning ? "bg-warning/20" : "bg-safe/20"
              )}
            >
              {direction === 'left' && <ChevronLeft className={cn("w-12 h-12", isCritical ? "text-critical" : "text-warning")} />}
              {direction === 'right' && <ChevronRight className={cn("w-12 h-12", isCritical ? "text-critical" : "text-warning")} />}
              {direction === 'center' && <ArrowUp className={cn("w-12 h-12", isCritical ? "text-critical" : "text-warning")} />}
            </motion.div>
          </div>

          <div className="flex flex-col gap-1">
            <h2 className={cn(
              "text-2xl font-bold uppercase tracking-tighter",
              isCritical ? "text-critical" : isWarning ? "text-warning" : "text-safe"
            )}>
              Object Detected
            </h2>
            <p className="text-zinc-400 text-xs uppercase tracking-widest font-bold">
              {direction} • {Math.round(distance)}cm
            </p>
          </div>

          {isCritical && (
            <motion.div
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ repeat: Infinity, duration: 0.5 }}
              className="flex items-center gap-2 bg-critical text-white px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest"
            >
              <AlertCircle className="w-3 h-3" />
              Stop Immediately
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
