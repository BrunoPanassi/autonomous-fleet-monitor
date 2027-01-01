import {
  createBrowserRouter,
  Navigate
} from 'react-router-dom';

import { AppLayout } from '../components/layout/AppLayout';
import { FleetDashboard } from '../pages/FleetDashboard';
import { VehicleDetails } from '../pages/VehicleDetails';
import { NotFound } from '../pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/fleet" replace />
      },
      {
        path: 'fleet',
        element: <FleetDashboard />
      },
      {
        path: 'fleet/:vehicleId',
        element: <VehicleDetails />
      },
      {
        path: '*',
        element: <NotFound />
      }
    ]
  }
]);