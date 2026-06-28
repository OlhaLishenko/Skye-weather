import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { colors } from "../../constants/colors";
import { Fonts, Typography } from "../../constants/fontsConfiguration";
import { DayInfo } from "../../types/DayInfo";
import { CurrentWeather } from "../../types/FavoriteCity";
import { LocationName } from "../../types/LocationName";
import { State } from "../../types/State";
import { WeeklyTemp } from "../../types/WeeklyTemp";
import ErrorBlock from "../Elements/ErrorBlock";

type WeatherInfoType = {
  title: string;
  locationName: State<LocationName>["data"];
  locationError: State<LocationName>["error"];
  weatherError: State<WeeklyTemp>["error"];
  currentTemp: CurrentWeather | null;
  tempIndicator: string;
  currentDay: DayInfo;
};

export default function WeatherInfo({
  title,
  locationName,
  locationError,
  weatherError,
  currentTemp,
  tempIndicator,
  currentDay,
}: WeatherInfoType) {
  return (
    <View style={styles.textContainer}>
      {locationError ? (
        <ErrorBlock message={locationError} />
      ) : (
        <Text style={styles.title}>
          {locationName.city ?? "-"}, {locationName.country ?? "-"}
        </Text>
      )}

      {weatherError && currentTemp === null ? (
        <ErrorBlock message={weatherError} />
      ) : (
        <Text style={styles.titleBig}>
          {currentTemp?.temp ?? "-"}
          {tempIndicator}
        </Text>
      )}

      <View
        style={{
          flexDirection: "row",
          gap: 5,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text style={styles.titleSmall}>{title}</Text>
        <View
          style={{
            backgroundColor: colors.textSecondary,
            width: 2,
            height: 30,
          }}
        ></View>
        <Text style={styles.titleSmall}>{currentDay.dayName}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  textContainer: {
    marginTop: 100,
    flexDirection: "column",
    gap: 3,
  },

  titleBig: {
    ...Typography.bigSecondary,
    textAlign: "center",
  },

  title: {
    ...Typography.bigSecondary,
    fontSize: Fonts.size.h3,
    textAlign: "center",
  },

  titleSmall: {
    ...Typography.bigSecondary,
    fontSize: Fonts.size.h5,
    color: colors.textSecondary,
    textAlign: "center",
    fontWeight: "700",
  },
});
