import { weatherApi } from "@/entities/weather/api";
import { FavoriteCity } from "@/shared/types/FavoriteCity";

export async function loadCurrentTempList(cityList: FavoriteCity[]) {
  const result = await Promise.allSettled(
    cityList.map(async (city: FavoriteCity) => {
      const weatherData = await weatherApi.current(
        city.latitude,
        city.longitude,
      );
      const { temp, rainSum, cloudCover, windSpeed } = weatherData;
      return {
        ...city,
        weather: {
          temp,
          rainSum,
          cloudCover,
          windSpeed,
        },
      };
    }),
  );
  const isFailedToLoadData =
    result.filter((r) => r.status === "rejected").length > 0;

  if (isFailedToLoadData) {
    throw new Error("Some of the weather data were not loaded");
  }

  return result
    .filter((r) => r.status === "fulfilled")
    .map((r) => (r as PromiseFulfilledResult<any>).value);
}
