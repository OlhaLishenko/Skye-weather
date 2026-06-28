import { loadCurrentTempList } from "@/features/weather/lib/loadCurrentTempList";
import { useAsyncStorage } from "@/shared/lib/storage/useAsyncStorage";
import { FavoriteCity, FavoriteCityWeather } from "@/shared/types/FavoriteCity";
import React, { useEffect, useState } from "react";
import FavoriteCitiesView from "./FavoriteCitiesView";

export default function FavoriteCitiesContainer() {
  const {
    value: cities,
    deleteFromStorage: removeCity,
    isLoading,
  } = useAsyncStorage<FavoriteCity>("favoriteCities", []);
  const [activeWeather, setActiveWeather] = useState<FavoriteCityWeather[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isLoading) return;
    const fetchCitiesTemp = async () => {
      try {
        const updatedData: FavoriteCityWeather[] =
          await loadCurrentTempList(cities);
        setActiveWeather(updatedData);
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : "Can not load cities weather",
        );
      }
    };
    fetchCitiesTemp();
  }, [isLoading, cities]);

  const deleteCity = (id: string) => {
    setActiveWeather((prev) => prev.filter((city) => city.id !== id));
    removeCity(id);
  };

  return (
    <FavoriteCitiesView
      isLoading={isLoading}
      activeWeather={activeWeather}
      deleteCity={deleteCity}
      error={error}
    />
  );
}
