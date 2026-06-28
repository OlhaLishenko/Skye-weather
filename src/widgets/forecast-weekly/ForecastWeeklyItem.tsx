import {
  findForecastImage,
  ForecastImage,
} from "@/features/weather/lib/findForecastImage";
import { colors } from "@/shared/constants/colors";
import { Typography } from "@/shared/constants/fontsConfiguration";
import { customStyles } from "@/shared/styles/customStyles";
import { DayInfo } from "@/shared/types/DayInfo";
import { WeeklyTemp } from "@/shared/types/WeeklyTemp";
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

type ForecastWeeklyItemType = {
  dayWeather: WeeklyTemp;
  currentDay: DayInfo;
};

export default function ForecastWeeklyItem({
  dayWeather,
  currentDay,
}: ForecastWeeklyItemType) {
  const isToday = currentDay.dayNumber === dayWeather.id;
  const image: ForecastImage = findForecastImage(dayWeather);

  return (
    <View style={[styles.container, isToday ? styles.containerActive : ""]}>
      <Text style={styles.title}>{dayWeather.weekDay}</Text>
      <View>
        <Image
          source={image.imageBig}
          resizeMode='contain'
          style={customStyles.tempImageSize}
        />
      </View>
      <Text style={styles.textTemperature}>{dayWeather.temp}°</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    boxShadow: `0px 0px 10px 0.0001px ${colors.bgHomePage}`,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    width: 60,
    height: 146,
    borderRadius: 30,
    backgroundColor: "transparent",
    borderStyle: "solid",
    marginVertical: 20,
  },

  containerActive: {
    backgroundColor: colors.bgAccentOpacity,
  },

  title: {
    ...Typography.medium,
    marginBottom: 12,
  },

  textTemperature: {
    ...Typography.medium,
    marginTop: 26,
  },
});
