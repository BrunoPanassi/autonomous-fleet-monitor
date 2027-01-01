import {
  Link,
  useParams
} from 'react-router-dom';

import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';

import {
  useVehicleQuery
} from '../features/fleet/hooks/useVehicleQuery.ts';

import {
  ApiError
} from '../features/fleet/api/fleetApi';
import { CardContent } from '@mui/material';

export function VehicleDetails() {
  const { vehicleId = '' } = useParams();

  const {
    data: vehicle,
    isPending,
    isError,
    error
  } = useVehicleQuery(vehicleId);

  if (isPending) {
    return <CircularProgress />;
  }

  if (isError) {
    const notFound =
      error instanceof ApiError &&
      error.status === 404;

    return (
      <Alert severity="error">
        {notFound
          ? 'Vehicle not found.'
          : 'Failed to load vehicle.'}
        <Button component={Link} to="/fleet">
            Back to Fleet
        </Button>
      </Alert>
    );
  }

  if (!vehicle) {
    return <Alert severity="info">No data.</Alert>;
  }

  return (
    <Container maxWidth="md">
      <Button component={Link} to="/fleet">
        Back to Fleet
      </Button>

      <Typography variant="h4" sx={{ my: 3 }}>
        Vehicle Details — {vehicle.id}
        <br />{vehicle.model}
      </Typography>

      <Typography variant="h5" sx={{ my: 3 }}>
        Operational Status: {vehicle.status}
      </Typography>

      <CardContent>
        {`Speed: ${vehicle.speed} km/h, Battery: ${vehicle.batteryLevel}%, Temperature: ${vehicle.temperature}°C`}
      </CardContent>

      <Typography variant="h5" sx={{ my: 3 }}>
        Location: Latitude {vehicle.latitude}, Longitude {vehicle.longitude}
      </Typography>

      <Typography variant="h6" sx={{ my: 3 }}>
        Last communication: {new Date(vehicle.lastUpdatedAt).toLocaleString()}
      </Typography>

      <Typography variant="h4" sx={{ my: 3 }}>
        Telemetry History:
      </Typography>
    </Container>
  );
}