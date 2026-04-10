import React from 'react';
import { ObstacleEvent } from '@/src/types';
import { cn } from '@/src/lib/utils';
import { AlertTriangle, Clock, MapPin } from 'lucide-react';

interface IncidentLogProps {
  events: ObstacleEvent[];
}

export const IncidentLog: React.FC<IncidentLogProps> = ({ events }) => {
  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="flex items-center justify-between px-1">
        <h3 className="text-zinc-400 text-xs uppercase tracking-[0.2em] font-bold">Recent Obstacles</h3>
        <button className="text-[10px] text-neon-accent uppercase tracking-wider font-bold hover:opacity-80 transition-opacity">
          View Map
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {events.map((event, index) => (
          <div 
            key={event.id}
            className={cn(
              "glass-panel p-4 flex flex-col gap-3 transition-all hover:border-zinc-700",
              index === 0 && "md:col-span-2 bg-zinc-900/80"
            )}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={cn(
                  "w-2 h-2 rounded-full",
                  event.status === 'critical' ? "bg-critical animate-pulse" : 
                  event.status === 'warning' ? "bg-warning" : "bg-safe"
                )} />
                <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                  {event.status} Alert
                </span>
              </div>
              <div className="flex items-center gap-1 text-zinc-500">
                <Clock className="w-3 h-3" />
                <span className="text-[10px] font-mono">
                  {new Date(event.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                </span>
              </div>
            </div>

            <div className="flex items-end justify-between">
              <div className="flex flex-col">
                <span className="text-2xl font-mono font-bold tracking-tighter">
                  {event.distance}cm
                </span>
                <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">
                  Distance
                </span>
              </div>
              
              <div className="flex flex-col items-end">
                <div className="flex items-center gap-1 text-zinc-300">
                  <MapPin className="w-3 h-3" />
                  <span className="text-[10px] uppercase font-bold tracking-wider">
                    {event.direction}
                  </span>
                </div>
                <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">
                  Direction
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
