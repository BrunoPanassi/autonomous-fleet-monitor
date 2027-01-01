import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';

import {
  useVehiclesQuery
} from '../features/fleet/hooks/useVehiclesQuery';

import {
  FleetDashboardContent
} from '../components/layout/FleetDashboardContent';

export function FleetDashboard() {
  const {
    data: vehicles,
    isPending,
    isError,
    refetch
  } = useVehiclesQuery();

  if (isPending) {
    return <CircularProgress />;
  }

  if (isError && !vehicles) {
    return (
      <Alert
        severity="error"
        action={
          <Button onClick={() => void refetch()}>
            Retry
          </Button>
        }
      >
        Failed to load fleet.
      </Alert>
    );
  }

  if (!vehicles?.length) {
    return (
      <Alert severity="info">
        No vehicles available.
      </Alert>
    );
  }

  return (
    <FleetDashboardContent
      initialVehicles={vehicles}
    />
  );
}