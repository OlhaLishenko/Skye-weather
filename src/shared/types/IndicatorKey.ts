import { WeeklyTemp } from "./WeeklyTemp";

export type IndicatorKey = keyof Pick<
  WeeklyTemp,
  | "sunrise"
  | "surfacePressure"
  | "uvIndex"
  | "visibility"
  | "daylightDuration"
  | "humidity"
>;
