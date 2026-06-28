import { useAppSelector } from "@/app/store/reduxTypes";
import { findForecastImage } from "@/features/weather/lib/findForecastImage";
import { colors } from "@/shared/constants/colors";
import { Fonts } from "@/shared/constants/fontsConfiguration";
import { getWeatherIcons } from "@/shared/lib/getWeatherIcons";
import { customStyles } from "@/shared/styles/customStyles";
import { WeeklyTemp } from "@/shared/types/WeeklyTemp";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

const forecastBgBlock = require("@/../assets/images/ForecastBlock_shadow.png");

type ForecastType = {
  tempData: WeeklyTemp;
};

export default function ForecastList({ tempData }: ForecastType) {
  const image = findForecastImage(tempData);
  const searchCity = useAppSelector((state) => state.searchCity.data);

  const indicators = getWeatherIcons({
    rainSum: tempData.rainSum,
    windSpeed: tempData.windSpeed,
    cloudCover: tempData.cloudCover,
  });

  return (
    <View
      style={{
        height: 220,
        flexDirection: "column",
        justifyContent: "flex-end",
        position: "relative",
      }}
    >
      <Image source={forecastBgBlock} style={styles.bg} resizeMode='contain' />
      <View style={[StyleSheet.absoluteFill]}>
        <View style={styles.textContainer}>
          <View style={[customStyles.flexRow, { marginRight: 180 }]}>
            <Text style={styles.textBig}>{tempData.temp}°</Text>
            <Text style={styles.textSmall}>{tempData.weekDay}.</Text>
          </View>

          <Text style={styles.textSmall}>
            {searchCity.city}, {searchCity.country}
          </Text>

          <LinearGradient
            colors={["transparent", colors.textPrimary, "transparent"]}
            start={{ x: 0, y: 1 }}
            end={{ x: 1, y: 1 }}
            style={{
              height: 5,
              width: "50%",
            }}
          ></LinearGradient>

          <View style={{ flexDirection: "row", gap: 5, alignItems: "center" }}>
            {indicators.map((indicator) => (
              <View key={indicator.id} style={styles.indicatorContainer}>
                <Image
                  style={{ width: 16, height: 16 }}
                  source={indicator.icon}
                />
                <Text style={styles.textSmall}>
                  {indicator.value} {indicator.unit}
                </Text>
              </View>
            ))}
          </View>
        </View>
        <Image
          source={image.imageBig}
          style={{
            position: "absolute",
            top: 10,
            width: 150,
            height: 150,
            right: 15,
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bg: {
    width: "100%",
  },

  textBig: {
    fontSize: 64,
    fontWeight: "300",
    fontStyle: "normal",
    color: colors.textPrimary,
    fontFamily: Fonts.family.regular,
    lineHeight: 51,
  },

  textSmall: {
    fontSize: 16,
    fontWeight: "400",
    fontStyle: "normal",
    color: colors.textPrimary,
    fontFamily: Fonts.family.regular,
  },

  textContainer: {
    flex: 1,
    flexDirection: "column",
    gap: 10,
    paddingLeft: 30,
    paddingBottom: 40,
    justifyContent: "flex-end",
  },

  indicatorContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
});
