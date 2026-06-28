export interface WeeklyWeatherResponse {
  latitude: number;
  longitude: number;
  generationtime_ms: number;
  utc_offset_seconds: number;
  timezone: string;
  timezone_abbreviation: string;
  elevation: number;
  daily_units: DailyUnits;
  daily: Daily;
}

export interface DailyUnits {
  time: string;
  temperature_2m_max: string;
  temperature_2m_min: string;
  rain_sum: string;
  cloud_cover_mean: string;
  wind_speed_10m_max: string;
  sunrise: string;
  uv_index_max: string;
  daylight_duration: string;
  surface_pressure_mean: string;
  relative_humidity_2m_mean: string;
  visibility_mean: string;
}

export interface Daily {
  time: string[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  rain_sum: number[];
  cloud_cover_mean: number[];
  wind_speed_10m_max: number[];
  sunrise: string[];
  uv_index_max: number[];
  daylight_duration: number[];
  surface_pressure_mean: number[];
  relative_humidity_2m_mean: number[];
  visibility_mean: number[];
}
