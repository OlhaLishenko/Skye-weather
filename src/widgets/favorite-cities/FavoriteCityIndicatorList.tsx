import { StyleSheet, View } from "react-native";
import React from "react";
import FavoriteIndicator from "./FavoriteIndicator";
import { getWeatherIcons } from "../../shared/lib/getWeatherIcons";
import { WeatherIndicator } from "../../shared/types/IndicatorsType";

type FavoriteCityIndicatorListType = {
  weatherData: WeatherIndicator;
};

export default function FavoriteCityIndicatorList({
  weatherData,
}: FavoriteCityIndicatorListType) {
  const { rainSum, cloudCover, windSpeed } = weatherData;
  const indicators = getWeatherIcons({
    rainSum,
    cloudCover,
    windSpeed,
  });
  return (
    <View style={styles.indicatorList}>
      {indicators.map((indicator) => (
        <FavoriteIndicator indicator={indicator} key={indicator.id} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  indicatorList: {
    flexDirection: "row",
    gap: 15,
    justifyContent: "flex-end",
  },
});
