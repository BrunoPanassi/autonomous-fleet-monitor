import type { Vehicle } from '../types/vehicle';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? '/api';

export class ApiError extends Error {
    public readonly status: number;
  constructor(
    message: string,
    status: number
  ) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function request<T>(
  path: string,
  signal?: AbortSignal
): Promise<T> {
  const response = await fetch(
    `${API_BASE_URL}${path}`,
    { signal }
  );

  if (!response.ok) {
    throw new ApiError(
      `Request failed: ${response.status}`,
      response.status
    );
  }

  return response.json() as Promise<T>;
}

export function getVehicles(
  signal?: AbortSignal
): Promise<Vehicle[]> {
  return request<Vehicle[]>('/vehicles', signal);
}

export function getVehicleById(
  vehicleId: string,
  signal?: AbortSignal
): Promise<Vehicle> {
  return request<Vehicle>(
    `/vehicles/${encodeURIComponent(vehicleId)}`,
    signal
  );
}