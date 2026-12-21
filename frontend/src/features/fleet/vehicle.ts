export type VehicleStatus =
  | 'operational'
  | 'idle'
  | 'maintenance'
  | 'critical';

export interface Vehicle {
  id: string;
  model: string;
  status: VehicleStatus;
  speed: number;
  batteryLevel: number;
  temperature: number;
  latitude: number;
  longitude: number;
  lastUpdatedAt: string;
}