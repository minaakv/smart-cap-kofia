export type ProximityStatus = 'safe' | 'warning' | 'critical';

export interface ObstacleEvent {
  id: string;
  timestamp: number;
  distance: number;
  direction: 'left' | 'center' | 'right';
  status: ProximityStatus;
}

export interface TelemetryData {
  distance: number;
  batteryLevel: number;
  isBluetoothConnected: boolean;
  ping: number;
  activeDirection: 'left' | 'center' | 'right' | null;
}

export interface AppSettings {
  medianFilterSensitivity: number;
  hapticIntensity: number;
  isDarkMode: boolean;
}
