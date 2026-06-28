import { useAppNavigation } from "@/app/navigation/useAppNavigation";
import { useAppDispatch, useAppSelector } from "@/app/store/reduxTypes";
import { actions as searchCityActions } from "@/features/search-city/store/searchCity";
import { fetchNewCityTemp } from "@/features/search-city/store/searchCityTemp";
import { ForecastImage } from "@/features/weather/lib/findForecastImage";
import { formatTemp } from "@/shared/lib/formatTemp";
import { FavoriteCityWeather } from "@/shared/types/FavoriteCity";
import React, { useRef, useState } from "react";
import { Animated, Pressable } from "react-native";
import FavoriteCityItemView from "./FavoriteCityItemView";

type FavoriteCityItemContainerType = {
  city: FavoriteCityWeather;
  image: ForecastImage;
  deleteCity: (id: string) => void;
};

export default function FavoriteCityItemContainer({
  city,
  image,
  deleteCity,
}: FavoriteCityItemContainerType) {
  const [isDelBtn, setIsBtn] = useState(false);
  const currentCity = useAppSelector((state) => state.locationName);
  const navigation = useAppNavigation();
  const dispatch = useAppDispatch();

  const currentTemp: string = formatTemp(city.weather.temp);

  const opacityAnim = useRef(new Animated.Value(1)).current;

  const handleDeleteCity = (city: FavoriteCityWeather) => {
    deleteCity(city.id);
  };

  const handleShowDelBtn = () => {
    const newValue = isDelBtn === false ? 0.5 : 1;

    setIsBtn(!isDelBtn);
    Animated.timing(opacityAnim, {
      toValue: newValue,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  };
  const isActiveLocation: boolean = city.cityName === currentCity.data.city;

  const handleShowForecast = async () => {
    dispatch(
      searchCityActions.setData({
        latitude: city.latitude,
        longitude: city.longitude,
        country: city.country,
        city: city.cityName,
        timezone: "auto",
      }),
    );
    await dispatch(fetchNewCityTemp());
    navigation.navigate("Forecast");
  };

  return (
    <Pressable onPress={handleShowForecast}>
      <FavoriteCityItemView
        currentTemp={currentTemp}
        city={city}
        isActiveLocation={isActiveLocation}
        image={image}
        handleShowDelBtn={handleShowDelBtn}
        handleDeleteCity={handleDeleteCity}
        isDelBtn={isDelBtn}
        opacityAnim={opacityAnim}
      />
    </Pressable>
  );
}
