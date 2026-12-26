export interface TelemetryDelta {
  id: string;
  batteryDelta: number;
  latitudeDelta: number;
  longitudeDelta: number;
  temperatureDelta: number;
  speed: number;
}