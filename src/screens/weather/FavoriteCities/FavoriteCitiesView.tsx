import { findForecastImage } from "@/features/weather/lib/findForecastImage";
import { FavoriteCityWeather } from "@/shared/types/FavoriteCity";
import ErrorBlock from "@/shared/ui/Elements/ErrorBlock";
import Loader from "@/shared/ui/Elements/Loader";
import FavoriteCityItemContainer from "@/widgets/favorite-cities/FavoriteCityItem/FavoriteCityItemContainer";
import React from "react";
import { StyleSheet, View } from "react-native";
import WeatherLayout from "../WeatherLayout";

type FavoriteCitiesViewType = {
  isLoading: boolean;
  activeWeather: FavoriteCityWeather[];
  deleteCity: (id: string) => void;
  error: string | null;
};

export default function FavoriteCitiesView({
  isLoading,
  activeWeather,
  deleteCity,
  error,
}: FavoriteCitiesViewType) {
  return (
    <WeatherLayout title='FavoriteCities'>
      <Loader loader={isLoading} />
      <View style={styles.container}>
        {error ? (
          <ErrorBlock message={error} />
        ) : (
          <View style={styles.favoriteContainer}>
            {activeWeather.map((item) => (
              <FavoriteCityItemContainer
                city={item}
                key={item.id}
                image={findForecastImage(item.weather)}
                deleteCity={deleteCity}
              />
            ))}
          </View>
        )}
      </View>
    </WeatherLayout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
  },

  favoriteContainer: {
    flexDirection: "column",
    gap: 20,
  },
});
