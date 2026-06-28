export interface HourlyWeatherResponse {
  latitude: number;
  longitude: number;
  generationtime_ms: number;
  utc_offset_seconds: number;
  timezone: string;
  timezone_abbreviation: string;
  elevation: number;
  hourly_units: HourlyUnits;
  hourly: Hourly;
}

export interface HourlyUnits {
  time: string;
  temperature_2m: string;
  rain: string;
  cloud_cover: string;
  uv_index: string;
  is_day: string;
  wind_speed_10m: string;
}

export interface Hourly {
  time: string[];
  temperature_2m: number[];
  rain: number[];
  cloud_cover: number[];
  uv_index: number[];
  is_day: number[];
  wind_speed_10m: number[];
}
