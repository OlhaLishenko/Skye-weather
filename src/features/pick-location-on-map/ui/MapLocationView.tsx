import React from "react";
import { StyleSheet, Text, useWindowDimensions, View } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { useMapLocation } from "../model/useMapLocation";
import { mapPageTitle } from "@/shared/constants/variables";
import { customStyles } from "@/shared/styles/customStyles";
import ErrorBlock from "@/shared/ui/Elements/ErrorBlock";
import Popup from "@/shared/ui/Elements/Popup";

export default function MapLocationView() {
  const {
    isModal,
    handleCloseModal,
    handleSubmitChangeLocation,
    handleMapPress,
    initialCoords,
    temporaryCoords,
    error,
    coordinatesError,
  } = useMapLocation();

  const { height } = useWindowDimensions();
  const styles = createStyles(height);
  const isMapReady =
    initialCoords.latitude !== null &&
    initialCoords.longitude !== null &&
    temporaryCoords.latitude !== null &&
    temporaryCoords.longitude !== null;

  const errorMessage = error || coordinatesError || "Location not available";

  return (
    <>
      {isModal && (
        <Popup
          visibility={isModal}
          toClose={handleCloseModal}
          buttonSubmit={handleSubmitChangeLocation}
          buttonDascard={handleCloseModal}
          error={error}
        />
      )}
      <View>
        <Text style={customStyles.textSmall}>{mapPageTitle}</Text>
      </View>
      <View style={styles.mapContainer}>
        {!isMapReady ? (
          <ErrorBlock message={errorMessage} />
        ) : (
          <MapView
            style={styles.map}
            initialRegion={{
              latitude: initialCoords.latitude!,
              longitude: initialCoords.longitude!,
              latitudeDelta: initialCoords.latitudeDelta,
              longitudeDelta: initialCoords.longitudeDelta,
            }}
            userInterfaceStyle='dark'
            onLongPress={handleMapPress}
            moveOnMarkerPress={false}
          >
            <Marker
              coordinate={{
                latitude: temporaryCoords.latitude!,
                longitude: temporaryCoords.longitude!,
              }}
            />
          </MapView>
        )}
      </View>
    </>
  );
}

const createStyles = (height: number) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    map: {
      flex: 1,
    },

    mapContainer: {
      height: height * 0.8,
      marginHorizontal: 20,
      marginVertical: 20,
      borderRadius: 20,
      overflow: "hidden",
      ...customStyles.shadow,
    },
  });
