import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../app/store/reduxTypes";
import { CurrentWeather } from "../../../shared/types/FavoriteCity";
import { loadCurrentLocationName } from "../store/locationNameSlice";
import { weatherApi } from "@/entities/weather/api";
import { fetchWeeklyData } from "../store/weeklyTemp";

export function useHomeWeather() {
  const dispatch = useAppDispatch();
  const coordinates = useAppSelector((state) => state.coordinates);
  const { latitude, longitude } = coordinates.data;

  const [currentTemp, setCurrentTemp] = useState<CurrentWeather | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;

    const fetchInitData = async () => {
      if (latitude === null || longitude === null) {
        setError("Location is not available");
        setIsLoading(false);
        return;
      }

      try {
        const [, , currentWeather] = await Promise.all([
          dispatch(loadCurrentLocationName()).unwrap(),
          dispatch(fetchWeeklyData()).unwrap(),
          weatherApi.current(latitude, longitude),
        ]);

        const { temp, rainSum, cloudCover, windSpeed } = currentWeather;

        if (!alive) {
          return;
        }

        setCurrentTemp({
          temp: Math.round(temp),
          rainSum: rainSum,
          cloudCover: cloudCover,
          windSpeed: windSpeed,
        });
      } catch (error) {
        if (alive) {
          setError(
            error instanceof Error
              ? error.message
              : "Failed to fetch weather data",
          );
        }
      } finally {
        if (alive) {
          setIsLoading(false);
        }
      }
    };

    fetchInitData();
    return () => {
      alive = false;
    };
  }, [latitude, longitude, dispatch]);

  return { currentTemp, isLoading, error };
}
