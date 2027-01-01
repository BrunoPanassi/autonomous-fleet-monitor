import { useQuery } from '@tanstack/react-query';

import { getVehicleById } from '../api/fleetApi';
import { fleetQueryKeys } from '../api/fleetQueryKeys';

export function useVehicleQuery(vehicleId: string) {
  return useQuery({
    queryKey: fleetQueryKeys.detail(vehicleId),

    queryFn: ({ signal }) =>
      getVehicleById(vehicleId, signal),

    enabled: Boolean(vehicleId)
  });
}