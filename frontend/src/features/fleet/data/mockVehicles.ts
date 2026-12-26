import type { Vehicle } from '../types/vehicle.ts';

export const mockVehicles: Vehicle[] = [
  {
    id: 'TRK-001',
    model: 'Haul Truck A',
    status: 'operational',
    speed: 32,
    batteryLevel: 87,
    temperature: 68,
    latitude: -19.985,
    longitude: -43.846,
    lastUpdatedAt: new Date().toISOString()
  },
  {
    id: 'TRK-002',
    model: 'Haul Truck A',
    status: 'operational',
    speed: 24,
    batteryLevel: 72,
    temperature: 71,
    latitude: -19.987,
    longitude: -43.848,
    lastUpdatedAt: new Date().toISOString()
  },
  {
    id: 'TRK-003',
    model: 'Haul Truck B',
    status: 'idle',
    speed: 0,
    batteryLevel: 94,
    temperature: 43,
    latitude: -19.982,
    longitude: -43.841,
    lastUpdatedAt: new Date().toISOString()
  },
  {
    id: 'TRK-004',
    model: 'Haul Truck B',
    status: 'maintenance',
    speed: 0,
    batteryLevel: 45,
    temperature: 56,
    latitude: -19.986,
    longitude: -43.844,
    lastUpdatedAt: new Date().toISOString()
  },
  {
    id: 'TRK-005',
    model: 'Haul Truck C',
    status: 'critical',
    speed: 0,
    batteryLevel: 12,
    temperature: 56,
    latitude: -19.981,
    longitude: -43.841,
    lastUpdatedAt: new Date().toISOString()
  },
  {
    id: 'TRK-006',
    model: 'Haul Truck C',
    status: 'operational',
    speed: 28,
    batteryLevel: 68,
    temperature: 68,
    latitude: -19.982,
    longitude: -43.842,
    lastUpdatedAt: new Date().toISOString()
  }
];