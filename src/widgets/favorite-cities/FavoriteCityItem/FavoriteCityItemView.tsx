import { ForecastImage } from "@/features/weather/lib/findForecastImage";
import { colors } from "@/shared/constants/colors";
import { Typography } from "@/shared/constants/fontsConfiguration";
import { tempIndicator } from "@/shared/constants/variables";
import { FavoriteCityWeather } from "@/shared/types/FavoriteCity";
import DeleteBtn from "@/shared/ui/Elements/DeleteBtn";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import FavoriteCityIndicatorList from "../FavoriteCityIndicatorList";
import DotsBtn from "@/shared/ui/Elements/DotsBtn";

type FavoriteCityItemViewType = {
  currentTemp: string;
  city: FavoriteCityWeather;
  isActiveLocation: boolean;
  image: ForecastImage;
  handleShowDelBtn: () => void;
  handleDeleteCity: (city: FavoriteCityWeather) => void;
  isDelBtn: boolean;
  opacityAnim: Animated.Value;
};

export default function FavoriteCityItemView({
  currentTemp,
  city,
  isActiveLocation,
  image,
  handleShowDelBtn,
  handleDeleteCity,
  isDelBtn,
  opacityAnim,
}: FavoriteCityItemViewType) {
  const gradientStyle = [
    styles.favoriteContainer,
    isActiveLocation && styles.activeFavoriteContainer,
  ];
  return (
    <LinearGradient
      colors={["transparent", colors.overlayLight, "transparent"]}
      locations={[0, 0.5, 1]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={gradientStyle}
    >
      <Animated.View
        style={{
          opacity: opacityAnim,
          flex: 1,
          flexDirection: "column",
          gap: 20,
        }}
      >
        <View style={styles.favoriteContent}>
          <View
            style={{
              flex: 1,
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "flex-start",
                gap: 5,
              }}
            >
              <View style={styles.favoriteIndicator} />
              <View style={styles.contentNameWrapper}>
                <Text
                  style={{ ...Typography.secondary, color: colors.textPrimary }}
                >
                  {city.cityName}
                </Text>
                <Text style={{ ...Typography.smallGrey }}>{city.country}</Text>
              </View>
            </View>

            <View style={{ flexDirection: "row" }}>
              <View style={styles.contentInfoWrapper}>
                <View style={styles.contentInfo}>
                  <Text style={Typography.secondary}>
                    {currentTemp}
                    {tempIndicator}
                  </Text>
                  <Text style={{ fontSize: 20 }}>{image.imageSmall}</Text>
                </View>

                <Text style={{ ...Typography.smallGrey }}>{image.title}</Text>
              </View>
              <DotsBtn handleShowDelBtn={handleShowDelBtn} />
            </View>
          </View>
        </View>

        <View
          style={{ height: 1, flex: 1, backgroundColor: colors.overlayLight }}
        />
        <FavoriteCityIndicatorList weatherData={city.weather} />
      </Animated.View>
      {isDelBtn && (
        <DeleteBtn deleteCity={handleDeleteCity} cityToDelete={city} />
      )}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  favoriteContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.overlayLight,
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderWidth: 0.4,
    borderColor: colors.textSecondary,
    position: "relative",
  },

  activeFavoriteContainer: {
    borderColor: colors.textPrimary,
    borderWidth: 0.8,
  },

  favoriteIndicator: {
    width: 10,
    height: 10,
    borderRadius: 10,
    backgroundColor: "#7d78ff",
    marginRight: 10,
    marginTop: 7,
  },

  favoriteContent: {
    flex: 1,
    flexDirection: "row",
  },

  contentNameWrapper: {
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 5,
  },

  contentInfoWrapper: {
    flexDirection: "column",
    gap: 5,
    alignItems: "center",
  },
  contentInfo: {
    flexDirection: "row",
    gap: 5,
    alignItems: "center",
  },
});
