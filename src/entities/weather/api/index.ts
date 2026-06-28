import { Weather } from "@/services/weather.service";

export const weatherApi = {
  current: Weather.current,
  weekly: Weather.weekly,
  hourly: Weather.hourly,
};
