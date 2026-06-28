import { State } from "@/shared/types/State";
import { WeeklyTemp } from "@/shared/types/WeeklyTemp";
import ErrorBlock from "@/shared/ui/Elements/ErrorBlock";
import Loader from "@/shared/ui/Elements/Loader";
import ForecastHeader from "@/widgets/forecast-list/ForecastHeader";
import ForecastList from "@/widgets/forecast-list/ForecastList";
import React from "react";
import { StyleSheet, View } from "react-native";
import WeatherLayout from "../WeatherLayout";

type ForecastViewType = {
  cityTemp: WeeklyTemp[];
  searchCityTempLoader: State<WeeklyTemp>["loader"];
  searchCityTempError: State<WeeklyTemp>["error"];
  toggleFavorite: () => void;
  favoriteCitiesLoading: boolean;
  isFavorite: boolean;
};

export default function ForecastView({
  cityTemp,
  searchCityTempLoader,
  searchCityTempError,
  toggleFavorite,
  favoriteCitiesLoading,
  isFavorite,
}: ForecastViewType) {
  return (
    <WeatherLayout title='Forecast'>
      <ForecastHeader
        toggleFavorite={toggleFavorite}
        isFavorite={isFavorite}
        favoriteCitiesLoading={favoriteCitiesLoading}
      />

      {searchCityTempLoader ? (
        <Loader loader={searchCityTempLoader} />
      ) : searchCityTempError ? (
        <ErrorBlock message={searchCityTempError} />
      ) : (
        <View style={styles.listContainer}>
          {cityTemp.map((day) => (
            <ForecastList tempData={day} key={day.weekDay} />
          ))}
        </View>
      )}
    </WeatherLayout>
  );
}

const styles = StyleSheet.create({
  listContainer: {
    flex: 1,
    flexDirection: "column",
    gap: 20,
  },
});
