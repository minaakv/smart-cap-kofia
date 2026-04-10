import React from 'react';
import { Settings as SettingsIcon, Sliders, Bell, Bluetooth, ShieldCheck } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface SettingsProps {
  sensitivity: number;
  onSensitivityChange: (val: number) => void;
  onTestHaptics: () => void;
}

export const Settings: React.FC<SettingsProps> = ({ 
  sensitivity, 
  onSensitivityChange, 
  onTestHaptics 
}) => {
  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex items-center gap-2 px-1">
        <SettingsIcon className="w-4 h-4 text-zinc-500" />
        <h3 className="text-zinc-400 text-xs uppercase tracking-[0.2em] font-bold">Hardware Sync</h3>
      </div>

      <div className="glass-panel p-6 flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-neon-accent" />
              <span className="text-sm font-bold uppercase tracking-wider">Median Filter</span>
            </div>
            <span className="text-xs font-mono text-neon-accent">{sensitivity}%</span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={sensitivity}
            onChange={(e) => onSensitivityChange(parseInt(e.target.value))}
            className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-neon-accent"
          />
          <p className="text-[10px] text-zinc-500 leading-relaxed">
            Adjust the sensitivity of the obstacle detection algorithm. Higher values reduce noise but may increase latency.
          </p>
        </div>

        <div className="h-px bg-zinc-800 w-full" />

        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={onTestHaptics}
            className="flex flex-col items-center justify-center gap-3 p-4 rounded-xl border border-zinc-800 hover:bg-zinc-800/50 transition-all group"
          >
            <Bell className="w-5 h-5 text-zinc-500 group-hover:text-warning transition-colors" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Test Haptics</span>
          </button>

          <button className="flex flex-col items-center justify-center gap-3 p-4 rounded-xl border border-zinc-800 hover:bg-zinc-800/50 transition-all group">
            <Bluetooth className="w-5 h-5 text-zinc-500 group-hover:text-safe transition-colors" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Recalibrate</span>
          </button>
        </div>

        <div className="flex items-center gap-3 p-4 bg-safe/5 border border-safe/20 rounded-xl">
          <ShieldCheck className="w-5 h-5 text-safe" />
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-wider text-safe">System Secure</span>
            <span className="text-[9px] text-safe/60 uppercase tracking-tight">Firmware v2.4.1 • Encrypted BLE</span>
          </div>
        </div>
      </div>
    </div>
  );
};
