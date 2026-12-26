import Typography from "@mui/material/Typography";
import type { Vehicle } from "../types/vehicle";
import Stack from "@mui/material/Stack";

interface FleetSummaryProps {
  vehicles: Vehicle[];
}

interface VehicleStatusProps {
    status: string, value: number
}

function VehicleStatusCard({
    status, value
}: Readonly<VehicleStatusProps>){
    return (
        <div>
            <p>{status}</p>
            <p>{value}</p>
        </div>
    )
}

function VehicleStatusRow({
    vehicles
}: Readonly<FleetSummaryProps>){
    const totalVehicles = vehicles.length;

    const operationalVehicles = vehicles.filter(
    vehicle => vehicle.status === 'operational'
    ).length;

    const idleVehicles = vehicles.filter(
    vehicle => vehicle.status === 'idle'
    ).length;

    const maintenanceVehicles = vehicles.filter(
    vehicle => vehicle.status === 'maintenance'
    ).length;

    const criticalVehicles = vehicles.filter(
    vehicle => vehicle.status === 'critical'
    ).length;

    return (
        <Stack 
            direction="row" 
            spacing={2}
            sx={{
                justifyContent: 'center',
                alignItems: 'center',
                mt: 2,
            }}
        >
            <VehicleStatusCard status="total" value={totalVehicles}/>
            <VehicleStatusCard status="operational" value={operationalVehicles}/>
            <VehicleStatusCard status="idle" value={idleVehicles}/>
            <VehicleStatusCard status="maintenance" value={maintenanceVehicles}/>
            <VehicleStatusCard status="critical" value={criticalVehicles}/>
        </Stack>
    )
}

export function FleetSummary({
    vehicles
}: Readonly<FleetSummaryProps>){
    return (
        <div>
            <Typography variant="h5">
                Fleet Overview
            </Typography>
            <VehicleStatusRow vehicles={vehicles} />
        </div>
    )
}