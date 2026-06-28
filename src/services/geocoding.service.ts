import * as Location from "expo-location";

export const findCurrentGeo = async () => {
  const { status } = await Location.requestForegroundPermissionsAsync();

  if (status === "denied") {
    throw new Error("Permission to access location was denied");
  }

  const location = await Location.getCurrentPositionAsync({});

  return {
    latitude: location.coords.latitude,
    longitude: location.coords.longitude,
  };
};
