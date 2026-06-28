import { colors } from "@/shared/constants/colors";
import { Typography } from "@/shared/constants/fontsConfiguration";
import { ForecastType } from "@/shared/enums/ForecastType";
import { LinearGradient } from "expo-linear-gradient";
import React, { useMemo } from "react";
import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from "react-native";

type ForecastOptionsType = {
  handleSetActiveForecastType: (newActiveForecastType: ForecastType) => void;
  activeForecastType: ForecastType;
};

export default function ForecastOptions({
  handleSetActiveForecastType,
  activeForecastType,
}: ForecastOptionsType) {
  const FORECAST_OPTIONS = [
    { type: ForecastType.HOURLY, title: "Hourly Forecast" },
    { type: ForecastType.WEEKLY, title: "Weekly Forecast" },
  ];

  const indicatorStyle = useMemo(
    (): StyleProp<ViewStyle> => ({
      justifyContent:
        activeForecastType === ForecastType.WEEKLY ? "flex-end" : "flex-start",
    }),
    [activeForecastType],
  );

  return (
    <View style={{ flexDirection: "column" }}>
      <View style={styles.textContainer}>
        {FORECAST_OPTIONS.map((option) => (
          <Pressable
            onPress={() => handleSetActiveForecastType(option.type)}
            key={option.title}
          >
            <Text style={styles.text}>{option.title}</Text>
          </Pressable>
        ))}
      </View>

      <View style={[styles.indicator, indicatorStyle]}>
        <LinearGradient
          colors={["transparent", colors.textPrimary, "transparent"]}
          style={{ width: "50%", height: "100%" }}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        ></LinearGradient>
      </View>

      <View style={styles.separator}></View>
    </View>
  );
}

const styles = StyleSheet.create({
  textContainer: {
    flexDirection: "row",
    marginInline: 32,
    justifyContent: "space-between",
    alignSelf: "stretch",
  },

  text: {
    ...Typography.smallGrey,
  },

  separator: {
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    height: 1,
    marginTop: 0,
  },

  indicator: {
    width: "100%",
    height: 4,
    flexDirection: "row",
  },
});
