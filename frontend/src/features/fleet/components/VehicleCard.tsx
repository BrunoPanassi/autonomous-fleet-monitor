import type { Vehicle } from '../types/vehicle'
import { VehicleStatusChip } from '../../../components/VehicleStatusChip'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import LinearProgress from '@mui/material/LinearProgress'
import { Link } from 'react-router-dom';
import Button from '@mui/material/Button';

interface VehicleCardProps {
  vehicle: Vehicle;
}

interface LinearProgressProps {
  label: string, value: number, variant: string
}

function LinearProgressWithLabel({
  label, value, variant
}: Readonly<LinearProgressProps>){
  return (
    <div>
      <Typography variant="subtitle1" gutterBottom>
        {label}:
      </Typography>
      <LinearProgress
        variant="determinate"
        value={value}
      />
      {value.toFixed(0)}
      <span>{variant}</span>
    </div>
  )
}

function VehicleContent({
  vehicle
}: Readonly<VehicleCardProps>) {
  return (
    <CardContent>
      <Typography variant="h6" gutterBottom>
        {vehicle.id}
      </Typography>
      <Button
        component={Link}
        to={`/fleet/${encodeURIComponent(vehicle.id)}`}
        variant="outlined"
        size="small"
      >
        View Details
      </Button>
      <Typography variant="subtitle1" gutterBottom>
        <VehicleStatusChip status={vehicle.status} />
      </Typography>
      <LinearProgressWithLabel label='Speed' value={vehicle.speed} variant="km/h"/>
      <LinearProgressWithLabel label='Battery' value={vehicle.batteryLevel} variant="%"/>
      <LinearProgressWithLabel label='Temp' value={vehicle.temperature} variant="°C"/>
    </CardContent>
  )
}

export function VehicleCard({
  vehicle
}: Readonly<VehicleCardProps>) {
  return (
    <Card>
      <VehicleContent vehicle={vehicle} />
    </Card>
  )
}