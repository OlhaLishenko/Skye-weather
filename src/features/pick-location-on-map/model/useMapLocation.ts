import { useMemo, useState } from "react";
import { LongPressEvent } from "react-native-maps";
import { fetchNewCityTemp } from "../../search-city/store/searchCityTemp";
import { useAppNavigation } from "@/app/navigation/useAppNavigation";
import { useAppSelector, useAppDispatch } from "@/app/store/reduxTypes";
import { findCityByCoordinates } from "@/services/city.service";
import { getDelta } from "@/shared/lib/getDelta";
import { Coordinates } from "@/shared/types/Coordinates";
import { actions as searchCityAction } from "@/features/search-city/store/searchCity";

export function useMapLocation() {
  const coordinates = useAppSelector((state) => state.coordinates);
  const dispatch = useAppDispatch();
  const {
    data: { latitude: currentLatitude, longitude: currentLongitude },
    error: coordinatesError,
  } = coordinates;
  const navigation = useAppNavigation();

  const [isModal, setIsModal] = useState(false);

  const [temporaryCoords, setTemporaryCoords] = useState<Coordinates>({
    latitude: currentLatitude,
    longitude: currentLongitude,
  });
  const [error, setError] = useState<string | null>(null);

  const initialCoords = useMemo(() => {
    const { latitudeDelta, longitudeDelta } = getDelta(currentLatitude);
    return {
      latitude: currentLatitude,
      longitude: currentLongitude,
      latitudeDelta,
      longitudeDelta,
    };
  }, [currentLatitude, currentLongitude]);

  const handleMapPress = (e: LongPressEvent) => {
    const coords = e.nativeEvent.coordinate;
    if (!coords) {
      setError("Can't set this location. Try again");
      return;
    }
    setError(null);
    setTemporaryCoords(coords);
    setIsModal(true);
  };

  const handleSubmitChangeLocation = async () => {
    setError(null);
    try {
      const { city, country, timezone } = await findCityByCoordinates(
        temporaryCoords.latitude,
        temporaryCoords.longitude,
      );

      const newLocation = {
        latitude: temporaryCoords.latitude,
        longitude: temporaryCoords.longitude,
        city: city,
        country: country,
        timezone: timezone,
      };

      dispatch(searchCityAction.setData(newLocation));
      await dispatch(fetchNewCityTemp()).unwrap();
      setIsModal(false);

      navigation.navigate("Forecast");
    } catch {
      setError("Can not find city");
    }
  };

  const handleCloseModal = () => {
    setIsModal(false);
  };

  return {
    initialCoords,
    temporaryCoords,
    isModal,
    error,
    handleMapPress,
    handleSubmitChangeLocation,
    handleCloseModal,
    coordinatesError,
  };
}
