import { useEffect, useState } from "react";

import { mockVehicles } from "../data/mockVehicles";
import { simulateFleetTelemetry } from "../services/telemetrySimulator";
import type { Vehicle } from "../types/vehicle";
import type { TelemetryDelta } from "../types/telemetryDelta";

function createInitialFleet(updateAt: string): Vehicle[] {
  return mockVehicles.map((vehicle) => ({
    ...vehicle,
    lastUpdatedAt: updateAt,
  }));
}

function randomInt(min: number, max: number) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateTelemetryDelta(vehicles: Vehicle[]): TelemetryDelta[] {
  return vehicles.map((vehicle) => {
    const batteryDelta = randomInt(0, 100) / 100;
    const latitudeDelta = Math.random();
    const longitudeDelta = Math.random();
    const temperatureDelta = randomInt(0, 100) / 100;
    const speed = randomInt(0, 100) / 100;

    return {
      id: vehicle.id,
      batteryDelta,
      latitudeDelta,
      longitudeDelta,
      temperatureDelta,
      speed,
    };
  });
  
}

export function useFleet() {
  const [lastUpdateAt, setLastUpdateAt] = useState<string>(new Date().toISOString());

  const [vehicles, setVehicles] = useState<Vehicle[]>(createInitialFleet(lastUpdateAt));

  const [isSimulationRunning, setIsSimulationRunning] = useState(false);

  const [intervalMs, setIntervalMs] = useState(2000);

  function startSimulation() {
    setIsSimulationRunning(true);
  }

  function pauseSimulation() {
    setIsSimulationRunning(false);
  }

  function resetSimulation() {
    const updatedAt = new Date().toISOString();
    
    setIsSimulationRunning(false);
    setVehicles(createInitialFleet(updatedAt));
    setLastUpdateAt(updatedAt);
  }

  useEffect(() => {
    if (!isSimulationRunning) {
      return;
    }

    const intervalId = window.setInterval(() => {
      const updatedAt = new Date().toISOString();
      const deltas = generateTelemetryDelta(mockVehicles);

      setLastUpdateAt(updatedAt);
      
      setVehicles((previousVehicles) =>
        simulateFleetTelemetry(previousVehicles, updatedAt, deltas),
      );
    }, intervalMs);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [isSimulationRunning, intervalMs]);

  return {
    vehicles,
    isSimulationRunning,
    startSimulation,
    pauseSimulation,
    resetSimulation,
    lastUpdateAt,
    intervalMs,
    setIntervalMs
  };
}