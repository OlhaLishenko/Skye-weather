import { locationClient } from "../api/locationClient";
import { LocationResponse } from "../api/types/locationResponseType";
import { getData } from "../shared/api/getData";

export async function findCoordsByCity(newCity: string) {
  const city = newCity.trim();

  if (!city) {
    throw new Error("City name is required");
  }

  const data = await getData<LocationResponse>(locationClient, "/search", {
    name: city,
    count: 10,
    language: "en",
    format: "json",
  });

  const { results } = data;

  if (!results || results.length === 0) {
    throw new Error("City not found");
  }

  const firstMatch = results[0];

  return {
    latitude: firstMatch.latitude,
    longitude: firstMatch.longitude,
    country: firstMatch.country,
    timezone: firstMatch.timezone,
  };
}
