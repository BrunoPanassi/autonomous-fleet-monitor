import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PauseIcon from "@mui/icons-material/Pause";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import Chip from "@mui/material/Chip";
import Select, { type SelectChangeEvent } from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import { Box } from "@mui/material";

interface SimulationControlsProps {
  isRunning: boolean;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  updatedAt: string;
  telemetryInterval: number;
  onTelemetryIntervalChange: (value: number) => void;
}

function StartButton({
  onStart,
  isRunning,
}: Readonly<{ onStart: () => void; isRunning: boolean }>) {
  return (
    <Button
      variant="contained"
      color="success"
      startIcon={<PlayArrowIcon />}
      disabled={isRunning}
      onClick={onStart}
    >
      Start Simulation
    </Button>
  );
}

function PauseButton({
  onPause,
  isRunning,
}: Readonly<{ onPause: () => void; isRunning: boolean }>) {
  return (
    <Button
      variant="contained"
      color="secondary"
      startIcon={<PauseIcon />}
      disabled={!isRunning}
      onClick={onPause}
    >
      Pause Simulation
    </Button>
  );
}

function ResetButton({ onReset }: Readonly<{ onReset: () => void }>) {
  return (
    <Button
      variant="outlined"
      color="primary"
      startIcon={<RestartAltIcon />}
      onClick={onReset}
    >
      Reset Simulation
    </Button>
  );
}

function formatDateToDDMMyyyyHHmmSS(dateString: string) {
    const [datePart, timePart] = dateString.split('T');
    const [year, month, day] = datePart.split('-');
    const time = timePart.split('.')[0];

    return `${day}/${month}/${year} ${time}`;
}

type TelemetryIntervalSelectProps = {
  value: number;
  onChange: (value: number) => void;
};

function TelemetryIntervalSelect({ value, onChange }: TelemetryIntervalSelectProps) {

  function handleChange(
    event: SelectChangeEvent<number>
  ) {
    onChange(event.target.value as number);
  }
  return (
    <Box sx={{
      display: 'flex',
      justifyContent: 'flex-end',
      alignItems: 'center',
      mr: 2,
    }}>
      <FormControl size="small" sx={{ minWidth: 200, mt: 3 }}>
      <InputLabel id="telemetry-interval-select-label">
        Telemetry Interval
      </InputLabel>

      <Select<number>
        labelId="telemetry-interval-select-label"
        id="telemetry-interval-select"
        value={value}
        label="Telemetry Interval"
        onChange={handleChange}
      >
        <MenuItem value={500}>Fast</MenuItem>
        <MenuItem value={2000}>Normal</MenuItem>
        <MenuItem value={5000}>Slow</MenuItem>
      </Select>
    </FormControl>
    </Box>
  )
}

export function SimulationControls({
  isRunning,
  onStart,
  onPause,
  onReset,
  updatedAt,
  telemetryInterval,
  onTelemetryIntervalChange
}: Readonly<SimulationControlsProps>) {
  return (
    <Box>
      <Stack
        direction="row"
        spacing={2}
        sx={{
          justifyContent: "center",
          alignItems: "center",
          marginTop: 6,
          marginBottom: 2,
        }}
      >
        {isRunning ? (
          <PauseButton onPause={onPause} isRunning={isRunning} />
        ) : (
          <StartButton onStart={onStart} isRunning={isRunning} />
        )}
        <ResetButton onReset={onReset} />
        <Chip
          label={isRunning ? "Live Simulation" : "Paused"}
          color={isRunning ? "success" : "default"}
        />
      </Stack>
      <Stack
        spacing={2}
        sx={{
          alignItems: "flex-start",
          marginTop: 6,
          marginBottom: 2,
        }}
      >
        <span>Telemetry interval: {telemetryInterval} ms</span>
        <span>Last update: {formatDateToDDMMyyyyHHmmSS(updatedAt)}</span>
        <TelemetryIntervalSelect value={telemetryInterval} onChange={onTelemetryIntervalChange} />
      </Stack>
    </Box>
  );
}