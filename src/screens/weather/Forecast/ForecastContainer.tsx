import React from "react";
import ForecastView from "./ForecastView";
import { useAppSelector } from "@/app/store/reduxTypes";
import { useFavoriteCity } from "@/features/toggle-favorite-city/model/useFavoriteCity";

export default function ForecastContainer() {
  const {
    data: searchCityTempList,
    error: searchCityTempError,
    loader: searchCityTempLoader,
  } = useAppSelector((state) => state.searchCityTemp);

  const { isFavorite, toggleFavorite, favoriteCitiesLoading } =
    useFavoriteCity();

  return (
    <ForecastView
      toggleFavorite={toggleFavorite}
      cityTemp={searchCityTempList}
      searchCityTempLoader={searchCityTempLoader}
      searchCityTempError={searchCityTempError}
      favoriteCitiesLoading={favoriteCitiesLoading}
      isFavorite={isFavorite}
    />
  );
}
