import { useAppSelector } from "@/app/store/reduxTypes";
import { useAsyncStorage } from "@/shared/lib/storage/useAsyncStorage";
import { FavoriteCity } from "@/shared/types/FavoriteCity";
import * as Crypto from "expo-crypto";
import { useMemo } from "react";

export function useFavoriteCity() {
  const currentWeatherLocation = useAppSelector(
    (state) => state.searchCity.data,
  );
  const {
    value: cities,
    saveInStorage,
    deleteFromStorage,
    isLoading: favoriteCitiesLoading,
  } = useAsyncStorage<FavoriteCity>("favoriteCities", []);

  const isFavorite = useMemo(
    () =>
      cities.some(
        (c) =>
          c.cityName === currentWeatherLocation.city &&
          c.country === currentWeatherLocation.country,
      ),
    [cities, currentWeatherLocation.city, currentWeatherLocation.country],
  );

  const toggleFavorite = () => {
    const { city, country, latitude, longitude } = currentWeatherLocation;

    if (!city || !country || latitude === null || longitude === null) return;

    const existingCity = cities.find(
      (c) => c.cityName === city && c.country === country,
    );

    if (existingCity) {
      deleteFromStorage(existingCity.id);
    } else {
      saveInStorage({
        id: Crypto.randomUUID(),
        cityName: city,
        country: country,
        latitude: latitude,
        longitude: longitude,
      });
    }
  };

  return { isFavorite, toggleFavorite, favoriteCitiesLoading };
}
