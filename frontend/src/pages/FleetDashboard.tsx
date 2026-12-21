import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Select, { type SelectChangeEvent } from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';

import { mockVehicles } from '../features/fleet/data/mockVehicles';
import { FleetSummary } from '../features/fleet/components/FleetSummary';
import { VehicleCard } from '../features/fleet/components/VehicleCard';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

import { useState } from 'react';
import type {
  VehicleStatus
} from '../features/fleet/vehicle';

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
    <FormControl fullWidth size="small">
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
        <MenuItem value="offline">Maintenance</MenuItem>
        <MenuItem value="maintenance">Critical</MenuItem>
      </Select>
    </FormControl>
  )
}

export function FleetDashboard() {
  const [statusFilter, setStatusFilter] =
    useState<StatusFilter>('all');

  const filteredVehicles = mockVehicles.filter(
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

        <FleetSummary vehicles={mockVehicles} />
        <VehicleStatusFilter value={statusFilter} onChange={setStatusFilter} />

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
  );
}