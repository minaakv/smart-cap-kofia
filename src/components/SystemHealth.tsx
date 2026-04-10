import React from 'react';
import { Battery, Bluetooth, Activity, Wifi } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface SystemHealthProps {
  batteryLevel: number;
  isBluetoothConnected: boolean;
  ping: number;
}

export const SystemHealth: React.FC<SystemHealthProps> = ({ 
  batteryLevel, 
  isBluetoothConnected, 
  ping 
}) => {
  return (
    <div className="grid grid-cols-3 gap-3 w-full">
      <div className="glass-panel p-4 flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-zinc-500 text-[10px] uppercase tracking-wider font-bold">Power</span>
          <Battery className={cn("w-4 h-4", batteryLevel < 20 ? "text-critical" : "text-safe")} />
        </div>
        <div className="flex items-baseline gap-1">
          <span className="text-xl font-mono font-bold">{batteryLevel}%</span>
          <span className="text-zinc-500 text-[10px]">9V</span>
        </div>
      </div>

      <div className="glass-panel p-4 flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-zinc-500 text-[10px] uppercase tracking-wider font-bold">Link</span>
          <Bluetooth className={cn("w-4 h-4", isBluetoothConnected ? "text-safe" : "text-zinc-600")} />
        </div>
        <div className="flex items-baseline gap-1">
          <span className="text-xl font-mono font-bold">{isBluetoothConnected ? "ON" : "OFF"}</span>
          <span className="text-zinc-500 text-[10px]">BLE</span>
        </div>
      </div>

      <div className="glass-panel p-4 flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-zinc-500 text-[10px] uppercase tracking-wider font-bold">Latency</span>
          <Activity className={cn("w-4 h-4", ping < 100 ? "text-safe" : "text-warning")} />
        </div>
        <div className="flex items-baseline gap-1">
          <span className="text-xl font-mono font-bold">{ping}</span>
          <span className="text-zinc-500 text-[10px]">MS</span>
        </div>
      </div>
    </div>
  );
};
