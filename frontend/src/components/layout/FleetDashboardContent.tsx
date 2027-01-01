import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Select, { type SelectChangeEvent } from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';

import { FleetSummary } from '../../features/fleet/components/FleetSummary';
import { VehicleCard } from '../../features/fleet/components/VehicleCard';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { useFleet } from '../../features/fleet/hooks/useFleet';
import { SimulationControls } from '../../features/fleet/components/SimulationControls';
import { useSearchParams } from 'react-router-dom';
import type {
  Vehicle, VehicleStatus
} from '../../features/fleet/types/vehicle';

type StatusFilter = VehicleStatus | 'all';

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
  },
});

type VehicleStatusFilterProps = {
  value: StatusFilter;
  onChange: (value: StatusFilter) => void;
};

function VehicleStatusFilter({ value, onChange }: Readonly<VehicleStatusFilterProps>) {

  function handleChange(
    event: SelectChangeEvent<StatusFilter>
  ) {
    onChange(event.target.value as StatusFilter);
  }
  return (
    <Box sx={{
      display: 'flex',
      justifyContent: 'flex-end',
      alignItems: 'center',
      mr: 2,
    }}>
      <FormControl size="small" sx={{ minWidth: 200, mt: 3 }}>
      <InputLabel id="vehicle-status-select-label">
        Vehicle Status
      </InputLabel>

      <Select<StatusFilter>
        labelId="vehicle-status-select-label"
        id="vehicle-status-select"
        value={value}
        label="Vehicle Status"
        onChange={handleChange}
      >
        <MenuItem value="all">All</MenuItem>
        <MenuItem value="operational">Operational</MenuItem>
        <MenuItem value="idle">Idle</MenuItem>
        <MenuItem value="maintenance">Maintenance</MenuItem>
        <MenuItem value="critical">Critical</MenuItem>
      </Select>
    </FormControl>
    </Box>
  )
}

interface FleetDashboardContentProps {
  initialVehicles: Vehicle[];
}

export function FleetDashboardContent({
  initialVehicles
}: Readonly<FleetDashboardContentProps>) {
  const {
    vehicles,
    isSimulationRunning,
    startSimulation,
    pauseSimulation,
    resetSimulation,
    lastUpdateAt,
    intervalMs,
    setIntervalMs
  } = useFleet(initialVehicles);

  const [searchParams, setSearchParams] =
    useSearchParams();

  const validStatuses = [
    'all',
    'operational',
    'idle',
    'maintenance',
    'critical'
  ] as const;

  type StatusFilter = typeof validStatuses[number];

  function isStatusFilter(
    value: string | null
  ): value is StatusFilter {
    return validStatuses.some(status => status === value);
  }

  const rawStatus = searchParams.get('status');

  const statusFilter = isStatusFilter(rawStatus)
    ? rawStatus
    : 'all';

  function handleStatusChange(status: StatusFilter) {
    setSearchParams(previous => {
      const next = new URLSearchParams(previous);

      if (status === 'all') {
        next.delete('status');
      } else {
        next.set('status', status);
      }

      return next;
    });
  }

  const filteredVehicles = vehicles.filter(
    vehicle =>
      statusFilter === 'all' ||
      vehicle.status === statusFilter
  );
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Container maxWidth="xl">
        <Typography variant="h4" component="h1" sx={{ my: 3 }}>
          Autonomous Fleet Monitor
        </Typography>

        <SimulationControls
          isRunning={isSimulationRunning}
          onStart={startSimulation}
          onPause={pauseSimulation}
          onReset={resetSimulation}
          updatedAt={lastUpdateAt}
          telemetryInterval={intervalMs}
          onTelemetryIntervalChange={setIntervalMs}
        />
        <FleetSummary vehicles={vehicles} />
        <VehicleStatusFilter value={statusFilter} onChange={handleStatusChange} />

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              lg: 'repeat(3, 1fr)'
            },
            gap: 2,
            mt: 3
          }}
        >
          {filteredVehicles.map(vehicle => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
            />
          ))}
        </Box>
      </Container>
    </ThemeProvider>
  );}