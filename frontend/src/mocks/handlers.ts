import {
  http,
  HttpResponse,
  delay
} from 'msw';

import { mockVehicles } from '../features/fleet/data/mockVehicles';

export const handlers = [
  http.get('/api/vehicles', async () => {
    await delay(500);

    return HttpResponse.json(mockVehicles);
  }),

  http.get(
    '/api/vehicles/:vehicleId',
    async ({ params }) => {
      await delay(500);

      const vehicle = mockVehicles.find(
        item => item.id === params.vehicleId
      );

      if (!vehicle) {
        return HttpResponse.json(
          { message: 'Vehicle not found' },
          { status: 404 }
        );
      }

      return HttpResponse.json(vehicle);
    }
  )
];