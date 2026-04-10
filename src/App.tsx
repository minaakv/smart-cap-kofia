import React, { useState, useEffect, useCallback } from 'react';
import { ProximityGauge } from './components/ProximityGauge';
import { SystemHealth } from './components/SystemHealth';
import { IncidentLog } from './components/IncidentLog';
import { HapticMirror } from './components/HapticMirror';
import { Settings } from './components/Settings';
import { TelemetryData, ObstacleEvent, ProximityStatus } from './types';
import { LayoutDashboard, Navigation, History, Settings as SettingsIcon, Shield } from 'lucide-react';
import { cn } from './lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'navigation' | 'history' | 'settings'>('dashboard');
  const [telemetry, setTelemetry] = useState<TelemetryData>({
    distance: 150,
    batteryLevel: 84,
    isBluetoothConnected: true,
    ping: 42,
    activeDirection: null
  });
  const [events, setEvents] = useState<ObstacleEvent[]>([]);
  const [sensitivity, setSensitivity] = useState(65);

  // Simulate IoT Data Stream
  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetry(prev => {
        // Random walk for distance simulation
        const delta = (Math.random() - 0.5) * 20;
        let newDistance = Math.max(20, Math.min(200, prev.distance + delta));
        
        // Occasionally simulate an obstacle
        let activeDirection = prev.activeDirection;
        if (Math.random() > 0.95) {
          const directions: ('left' | 'center' | 'right')[] = ['left', 'center', 'right'];
          activeDirection = directions[Math.floor(Math.random() * directions.length)];
          newDistance = 30 + Math.random() * 40; // Force close distance
        } else if (newDistance > 100) {
          activeDirection = null;
        }

        // Create event if critical
        if (newDistance < 50 && activeDirection && prev.distance >= 50) {
          const newEvent: ObstacleEvent = {
            id: Math.random().toString(36).substr(2, 9),
            timestamp: Date.now(),
            distance: Math.round(newDistance),
            direction: activeDirection,
            status: 'critical'
          };
          setEvents(evs => [newEvent, ...evs].slice(0, 10));
        }

        return {
          ...prev,
          distance: newDistance,
          activeDirection,
          ping: 30 + Math.floor(Math.random() * 30)
        };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleTestHaptics = useCallback(() => {
    // Simulate haptic feedback trigger
    console.log("Haptic test triggered");
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-8 pb-24"
          >
            <div className="flex flex-col gap-2">
              <h1 className="text-3xl font-bold tracking-tighter uppercase italic">Command Center</h1>
              <p className="text-zinc-500 text-xs uppercase tracking-widest font-bold">Real-time Telemetry</p>
            </div>

            <div className="glass-panel p-8 flex flex-col items-center">
              <ProximityGauge distance={telemetry.distance} />
            </div>

            <SystemHealth 
              batteryLevel={telemetry.batteryLevel}
              isBluetoothConnected={telemetry.isBluetoothConnected}
              ping={telemetry.ping}
            />

            <IncidentLog events={events.slice(0, 3)} />
          </motion.div>
        );
      case 'navigation':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-8 pb-24"
          >
            <div className="flex flex-col gap-2">
              <h1 className="text-3xl font-bold tracking-tighter uppercase italic">Active Navigation</h1>
              <p className="text-zinc-500 text-xs uppercase tracking-widest font-bold">Haptic Mirror Mode</p>
            </div>
            
            <div className="glass-panel p-12 flex flex-col items-center justify-center gap-6 min-h-[400px] text-center border-dashed">
              <div className="w-24 h-24 rounded-full border-4 border-zinc-800 flex items-center justify-center">
                <Shield className="w-10 h-10 text-zinc-700" />
              </div>
              <div className="flex flex-col gap-2">
                <h2 className="text-xl font-bold uppercase tracking-tight">Mirror Active</h2>
                <p className="text-zinc-500 text-sm leading-relaxed max-w-xs">
                  The app is now mirroring your Smart Cap's haptic feedback visually. Keep your phone in view or in hand.
                </p>
              </div>
            </div>
          </motion.div>
        );
      case 'history':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-8 pb-24"
          >
            <div className="flex flex-col gap-2">
              <h1 className="text-3xl font-bold tracking-tighter uppercase italic">Mobility Analytics</h1>
              <p className="text-zinc-500 text-xs uppercase tracking-widest font-bold">Incident Log</p>
            </div>
            <IncidentLog events={events} />
          </motion.div>
        );
      case 'settings':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-8 pb-24"
          >
            <div className="flex flex-col gap-2">
              <h1 className="text-3xl font-bold tracking-tighter uppercase italic">System Config</h1>
              <p className="text-zinc-500 text-xs uppercase tracking-widest font-bold">Hardware Sync</p>
            </div>
            <Settings 
              sensitivity={sensitivity}
              onSensitivityChange={setSensitivity}
              onTestHaptics={handleTestHaptics}
            />
          </motion.div>
        );
    }
  };

  return (
    <div className="min-h-screen max-w-md mx-auto relative overflow-hidden px-6 pt-12">
      {/* Background Glows */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full h-64 bg-neon-accent/5 blur-[100px] pointer-events-none" />
      
      {renderContent()}

      <HapticMirror 
        distance={telemetry.distance}
        direction={telemetry.activeDirection}
        isActive={activeTab === 'navigation' || telemetry.distance < 50}
      />

      {/* Navigation Bar */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-48px)] max-w-[360px] glass-panel p-2 flex items-center justify-between z-40 bg-zinc-900/90">
        <NavButton 
          active={activeTab === 'dashboard'} 
          onClick={() => setActiveTab('dashboard')}
          icon={<LayoutDashboard className="w-5 h-5" />}
          label="Home"
        />
        <NavButton 
          active={activeTab === 'navigation'} 
          onClick={() => setActiveTab('navigation')}
          icon={<Navigation className="w-5 h-5" />}
          label="Nav"
        />
        <NavButton 
          active={activeTab === 'history'} 
          onClick={() => setActiveTab('history')}
          icon={<History className="w-5 h-5" />}
          label="Log"
        />
        <NavButton 
          active={activeTab === 'settings'} 
          onClick={() => setActiveTab('settings')}
          icon={<SettingsIcon className="w-5 h-5" />}
          label="Sync"
        />
      </nav>
    </div>
  );
}

function NavButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all",
        active ? "bg-neon-accent/10 text-neon-accent" : "text-zinc-500 hover:text-zinc-300"
      )}
    >
      {icon}
      <span className="text-[9px] font-bold uppercase tracking-widest">{label}</span>
    </button>
  );
}
