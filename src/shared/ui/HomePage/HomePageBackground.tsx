import { colors } from "@/shared/constants/colors";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { ImageBackground, StyleSheet, View } from "react-native";
import { imageContent } from "../../constants/imageContent";

export default function HomePageBackground({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <View style={{ flex: 1 }}>
      <ImageBackground
        source={imageContent.homePage.imageBg}
        resizeMode='cover'
        style={styles.bg}
      >
        <LinearGradient
          colors={[colors.bgAccentOpacity, colors.bgSecondary]}
          style={{ flex: 1 }}
          start={[0.01, 1]}
          end={[0.8, 1]}
        >
          {children}
        </LinearGradient>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    justifyContent: "flex-end",
  },
});
