import { findCityByCoordinates } from "@/services/city.service";
import { findCurrentGeo } from "@/services/geocoding.service";
import { findCoordsByCity } from "@/services/location.service";

export const locationApi = {
  coordsByCity: findCoordsByCity,
  cityByCoords: findCityByCoordinates,
  currentGeo: findCurrentGeo,
};
