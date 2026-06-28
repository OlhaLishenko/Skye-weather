import * as Location from "expo-location";
import { getData } from "../shared/api/getData";
import { cityByGeoClient } from "../api/cityByGeoClient";
import { ReverseGeoResponse } from "../api/types/reverseGeoResponse";

export async function findCityByCoordinates(
  latitude: number | null,
  longitude: number | null,
) {
  if (latitude === null || longitude === null) {
    throw new Error("Location was not defined");
  }

  const [nominatimResult, expoResults] = await Promise.allSettled([
    getData<ReverseGeoResponse>(cityByGeoClient, "/reverse", {
        lat: latitude,
        lon: longitude,
        format: "json",
        "accept-language": "en",
    }),
    Location.reverseGeocodeAsync({
      latitude,
      longitude,
    }),
  ]);

  const nominatimData =
    nominatimResult.status === "fulfilled" ? nominatimResult.value : null;
  const expoResult =
    expoResults.status === "fulfilled" ? expoResults.value[0] : null;

  const city =
    expoResult?.city ??
    expoResult?.subregion ??
    nominatimData?.address?.city ??
    nominatimData?.address?.town ??
    nominatimData?.address?.village;

  const country = expoResult?.country ?? nominatimData?.address?.country;

  if (!city || !country) {
    throw new Error("City not found");
  }

  return {
    city,
    country,
    timezone: expoResult?.timezone,
  };
}
