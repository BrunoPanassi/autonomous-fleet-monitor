import type { TelemetryDelta } from '../types/telemetryDelta';
import type { Vehicle } from '../types/vehicle';

const DEFAULT_TELEMETRY_DELTA = 0.2;

function randomBetween(delta: number,min: number, max: number): number {
  return delta * (max - min) + min;
}

function clamp(
  value: number,
  min: number,
  max: number
): number {
  return Math.min(Math.max(value, min), max);
}

function simulateGeographicMovement(vehicle: Vehicle, longitudeDelta: number, latitudeDelta: number): Vehicle {
  const latitude = clamp(
    vehicle.latitude + randomBetween(latitudeDelta, -0.0005, 0.0005),
    -90,
    90
  );

  const longitude = clamp(
    vehicle.longitude + randomBetween(longitudeDelta, -0.0005, 0.0005),
    -180,
    180
  );

  return {
    ...vehicle,
    latitude,
    longitude
  };
}

function consumeBattery(vehicle: Vehicle, batteryDelta: number): Vehicle {
  const batteryLevel = clamp(
    vehicle.batteryLevel - randomBetween(batteryDelta, 0.1, 0.5),
    0,
    100
  );
  return {
    ...vehicle,
    batteryLevel
  };
}

function maintenanceSimulation(vehicle: Vehicle): Vehicle {
    if (vehicle.status !== 'maintenance') {
        return vehicle;
    }
    
    return {
        ...vehicle
    };
}

function idleSimulation(vehicle: Vehicle, batteryDelta: number): Vehicle {
    if (vehicle.status !== 'idle') {
        return vehicle;
    }

    vehicle = consumeBattery(vehicle, batteryDelta);
    return {
        ...vehicle
    };
}

export function simulateVehicleTelemetry(
  vehicle: Vehicle,
  updatedAt: string,
  telemetryDelta: TelemetryDelta | undefined
): Vehicle {

  if (vehicle.status !== 'operational') {
    let updatedVehicle = maintenanceSimulation(vehicle);
    updatedVehicle = idleSimulation(updatedVehicle, telemetryDelta?.batteryDelta ?? DEFAULT_TELEMETRY_DELTA);
    return {
      ...updatedVehicle,
      lastUpdatedAt: updatedAt
    };
  }

  vehicle = consumeBattery(vehicle, telemetryDelta?.batteryDelta ?? DEFAULT_TELEMETRY_DELTA);
  vehicle = simulateGeographicMovement(vehicle, telemetryDelta?.longitudeDelta ?? DEFAULT_TELEMETRY_DELTA, telemetryDelta?.latitudeDelta ?? DEFAULT_TELEMETRY_DELTA);
  const batteryLevel = vehicle.batteryLevel;

  const temperature = clamp(
    vehicle.temperature + randomBetween(telemetryDelta?.temperatureDelta ?? DEFAULT_TELEMETRY_DELTA, -1, 2),
    20,
    120
  );

  const isCritical =
    batteryLevel <= 10 ||
    temperature >= 95;

  return {
    ...vehicle,
    speed: isCritical
      ? 0
      : randomBetween(telemetryDelta?.speed ?? DEFAULT_TELEMETRY_DELTA, 15, 45),
    batteryLevel,
    temperature,
    status: isCritical ? 'critical' : 'operational',
    lastUpdatedAt: updatedAt
  };
}

export function simulateFleetTelemetry(
  vehicles: Vehicle[],
  updatedAt: string,
  telemetryDeltas: TelemetryDelta[]
): Vehicle[] {
  return vehicles.map((vehicle) => {
    const telemetryDelta = telemetryDeltas.find(delta => delta.id === vehicle.id);
    return simulateVehicleTelemetry(vehicle, updatedAt, telemetryDelta);
  });
}