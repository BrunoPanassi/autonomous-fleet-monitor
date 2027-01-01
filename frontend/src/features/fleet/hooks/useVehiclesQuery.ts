import { useQuery } from '@tanstack/react-query';

import { getVehicles } from '../api/fleetApi';
import { fleetQueryKeys } from '../api/fleetQueryKeys';

export function useVehiclesQuery() {
  return useQuery({
    queryKey: fleetQueryKeys.lists(),

    queryFn: ({ signal }) =>
      getVehicles(signal)
  });
}