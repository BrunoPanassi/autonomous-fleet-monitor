import Chip from '@mui/material/Chip';
import type { VehicleStatus } from '../features/fleet/types/vehicle.ts';

interface VehicleStatusChipProps {
  status: VehicleStatus;
}

const statusConfig = {
  operational: {
    label: 'Operational',
    color: 'success'
  },
  idle: {
    label: 'Idle',
    color: 'info'
  },
  maintenance: {
    label: 'Maintenance',
    color: 'warning'
  },
  critical: {
    label: 'Critical',
    color: 'error'
  }
} as const;

export function VehicleStatusChip({
  status
}: Readonly<VehicleStatusChipProps>) {
  const config = statusConfig[status];

  return (
    <Chip
      label={config.label}
      color={config.color}
      size="small"
    />
  );
}