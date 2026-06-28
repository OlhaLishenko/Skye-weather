import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import InputSearch from "../../features/search-city/ui/InputSearch";
import { Icons } from "../../shared/constants/icons";
import { customStyles } from "../../shared/styles/customStyles";
import Loader from "../../shared/ui/Elements/Loader";

type ForecastHeaderType = {
  toggleFavorite: () => void;
  favoriteCitiesLoading: boolean;
  isFavorite: boolean;
};

export default function ForecastHeader({
  toggleFavorite,
  isFavorite,
  favoriteCitiesLoading,
}: ForecastHeaderType) {
  return (
    <View style={styles.headerWrapper}>
      <InputSearch />

      <TouchableOpacity style={styles.button} onPress={toggleFavorite}>
        {isFavorite ? (
          <Icons.StarIconActive style={styles.buttonIcon} />
        ) : (
          <Icons.StarIcon style={styles.buttonIcon} />
        )}
      </TouchableOpacity>
      {favoriteCitiesLoading && <Loader loader={favoriteCitiesLoading} />}
    </View>
  );
}

const styles = StyleSheet.create({
  headerWrapper: {
    flex: 1,
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },

  button: {
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    height: "70%",
    aspectRatio: 1,
    ...customStyles.boxShadowStrength,
  },

  buttonIcon: {
    width: "60%",
    height: "60%",
  },
});
