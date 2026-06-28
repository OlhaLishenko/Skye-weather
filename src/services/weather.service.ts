import { WeeklyWeatherResponse } from "../api/types/WeeklyWeatherResponse";
import { CurrentWeatherResponse } from "../api/types/currentWeatherResponseType";
import { HourlyWeatherResponse } from "../api/types/hourlyWeatherResponseType";
import { weatherClient } from "../api/weatherClient";
import { getData } from "../shared/api/getData";

export function validateLocation(
  latitude: number | null,
  longitude: number | null,
) {
  if (latitude === null || longitude === null) {
    throw new Error("Untracked location");
  }
}

export const Weather = {
  async current(latitude: number | null, longitude: number | null) {
    validateLocation(latitude, longitude);

    const data = await getData<CurrentWeatherResponse>(
      weatherClient,
      "/forecast",
      {
        latitude,
        longitude,
        current: "temperature_2m,rain,cloud_cover,uv_index,wind_speed_10m",
      },
    );

    if (!data.current) {
      throw new Error("Unexpected API response");
    }

    return {
      temp: data.current.temperature_2m,
      rainSum: data.current.rain,
      cloudCover: data.current.cloud_cover,
      windSpeed: data.current.wind_speed_10m,
    };
  },

  async hourly(latitude: number | null, longitude: number | null) {
    validateLocation(latitude, longitude);

    const data = await getData<HourlyWeatherResponse>(
      weatherClient,
      "/forecast",
      {
        latitude,
        longitude,
        hourly:
          "temperature_2m,rain,cloud_cover,uv_index,is_day,wind_speed_10m",
      },
    );

    return {
      time: data.hourly.time,
      temp: data.hourly.temperature_2m,
      rainSum: data.hourly.rain,
      cloudCover: data.hourly.cloud_cover,
      windSpeed: data.hourly.wind_speed_10m,
      uvIndex: data.hourly.uv_index,
      isDay: data.hourly.is_day,
    };
  },

  async weekly(
    latitude: number | null,
    longitude: number | null,
    timezone?: string | null,
  ) {
    validateLocation(latitude, longitude);

    const data = await getData<WeeklyWeatherResponse>(
      weatherClient,
      "/forecast",
      {
        latitude,
        longitude,
        daily:
          "temperature_2m_max,temperature_2m_min,rain_sum,cloud_cover_mean,wind_speed_10m_max,sunrise,uv_index_max,daylight_duration,surface_pressure_mean,relative_humidity_2m_mean,visibility_mean",
        timezone: timezone ?? "auto",
      },
    );

    return {
      time: data.daily.time,
      temp: data.daily.temperature_2m_max,
      rainSum: data.daily.rain_sum,
      cloudCover: data.daily.cloud_cover_mean,
      windSpeed: data.daily.wind_speed_10m_max,
      sunrise: data.daily.sunrise,
      uvIndex: data.daily.uv_index_max,
      daylightDuration: data.daily.daylight_duration,
      surfacePressure: data.daily.surface_pressure_mean,
      humidity: data.daily.relative_humidity_2m_mean,
      visibility: data.daily.visibility_mean,
    };
  },
};
