import { colors } from "@/shared/constants/colors";
import { Fonts } from "@/shared/constants/fontsConfiguration";
import { weatherIndicators } from "@/shared/constants/variables";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { StyleSheet, Text } from "react-native";

export default function ForecastSliderHeader() {
  return (
    <LinearGradient
      colors={["transparent", colors.overlayLight, "transparent"]}
      start={{ x: 0, y: 1 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      {weatherIndicators.map((indicator) => (
        <Text style={styles.text} key={indicator}>
          {indicator}
        </Text>
      ))}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingHorizontal: 16,
    borderBottomWidth: 0.5,
    borderColor: colors.overlayLight,
  },
  text: {
    flex: 0.4,
    color: colors.textSecondary,
    textAlign: "center",
    paddingVertical: 5,
    fontFamily: Fonts.family.secondary,
    fontWeight: 100,
  },
});
