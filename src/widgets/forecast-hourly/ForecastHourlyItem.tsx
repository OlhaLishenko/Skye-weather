import { findForecastImage } from "@/features/weather/lib/findForecastImage";
import { colors } from "@/shared/constants/colors";
import { Typography } from "@/shared/constants/fontsConfiguration";
import { HourlyTemp } from "@/shared/types/HourlyTemp";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { FORECAST_INDICATOR_KEYS } from "../../shared/constants/variables";

type ForecastHourlyItemType = {
  hourlyWeather: HourlyTemp;
};

export default function ForecastHourlyItem({
  hourlyWeather,
}: ForecastHourlyItemType) {
  const image = findForecastImage(hourlyWeather);

  const gradientMidColor =
    hourlyWeather.id % 2 === 1 ? colors.overlayDark : colors.overlayLight;

  return (
    <LinearGradient
      colors={["transparent", gradientMidColor, "transparent"]}
      start={{ x: 0, y: 1 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.container}>
        <Text style={[styles.text, styles.tempItemBase]}>
          {hourlyWeather.time.slice(-5)}
        </Text>
        <View style={styles.tempItemBase}>
          <Text style={styles.text}>{hourlyWeather.temp}°</Text>
          <Image
            source={image.imageBig}
            resizeMode='contain'
            style={styles.image}
          />
        </View>
        {FORECAST_INDICATOR_KEYS.map(({ id, unit }) => (
          <Text style={[styles.text, styles.tempItemBase]} key={id}>
            {hourlyWeather[id]} {unit}
          </Text>
        ))}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  image: {
    width: 42,
    height: 42,
  },

  container: {
    flexDirection: "row",
    alignItems: "center",
    alignContent: "center",
    justifyContent: "center",
    width: "100%",
    paddingVertical: 5,
    flex: 1,
    paddingHorizontal: 5,
    textAlign: "center",
  },

  text: {
    ...Typography.medium,
    textAlign: "center",
  },

  tempItemBase: {
    flex: 0.4,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
});
