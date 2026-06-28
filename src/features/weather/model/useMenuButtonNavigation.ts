import { useAppNavigation } from "@/app/navigation/useAppNavigation";
import { useAppDispatch, useAppSelector } from "@/app/store/reduxTypes";
import { actions as searchCityActions } from "@/features/search-city/store/searchCity";
import { actions as searchCityTempActions } from "@/features/search-city/store/searchCityTemp";

export function useMenuButtonNavigation() {
  const navigation = useAppNavigation();
  const weeklyWeather = useAppSelector((state) => state.weeklyTemp);
  const locationName = useAppSelector((state) => state.locationName);
  const coordinates = useAppSelector((state) => state.coordinates.data);
  const dispatch = useAppDispatch();

  const navigateToForecast = () => {
    dispatch(searchCityTempActions.setData(weeklyWeather.data));
    dispatch(
      searchCityActions.setData({
        latitude: coordinates.latitude,
        longitude: coordinates.longitude,
        country: locationName.data.country,
        city: locationName.data.city,
      }),
    );
    navigation.navigate("Forecast");
  };

  return {
    navigateToForecast,
    navigateToMap: () => navigation.navigate("MapLocation"),
    navigateToFavorites: () => navigation.navigate("FavoriteCities"),
  };
}
