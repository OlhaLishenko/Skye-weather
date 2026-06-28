import { useAppDispatch } from "@/app/store/reduxTypes";
import { fetchNewLocation } from "@/features/search-city/store/searchCity";
import { fetchNewCityTemp } from "@/features/search-city/store/searchCityTemp";
import { colors } from "@/shared/constants/colors";
import { Icons } from "@/shared/constants/icons";
import React, { useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";

export default function InputSearch() {
  const dispatch = useAppDispatch();
  const [searchLocation, setSearchLocation] = useState<string>("");

  const handleChangeLocation = async () => {
    const result = await dispatch(fetchNewLocation(searchLocation));
    if (!fetchNewLocation.fulfilled.match(result)) return;
    await dispatch(fetchNewCityTemp());
  };

  return (
    <View style={styles.inputWrapper}>
      <Icons.SearchIcon />
      <TextInput
        style={styles.input}
        placeholder={"Search for a city"}
        placeholderTextColor={colors.textSecondary}
        onChangeText={(newLocation) => setSearchLocation(newLocation)}
        value={searchLocation}
        onSubmitEditing={handleChangeLocation}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  inputWrapper: {
    paddingVertical: 5,
    paddingHorizontal: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.bgHomePage,
    flex: 1,
    flexDirection: "row",
    gap: 5,
    alignItems: "center",
    boxShadow: `inset 0px 0px 15px 0.5px ${colors.bgHomePage}`,
  },
  icon: {
    width: 16,
    height: 16,
    marginRight: 5,
  },
  input: {
    flex: 1,
    fontSize: 17,
    fontWeight: "400",
    fontStyle: "normal",
    lineHeight: 22,
    letterSpacing: -0.40799999237060547,
    color: colors.textPrimary,
  },
});
