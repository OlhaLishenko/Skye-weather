export interface CurrentWeatherResponse {
  latitude: number;
  longitude: number;
  generationtime_ms: number;
  utc_offset_seconds: number;
  timezone: string;
  timezone_abbreviation: string;
  elevation: number;
  current_units: CurrentUnits;
  current: Current;
}

export interface CurrentUnits {
  time: string;
  interval: string;
  temperature_2m: string;
  rain: string;
  cloud_cover: string;
  wind_speed_10m: string;
}

export interface Current {
  time: string;
  interval: number;
  temperature_2m: number;
  rain: number;
  cloud_cover: number;
  wind_speed_10m: number;
}
