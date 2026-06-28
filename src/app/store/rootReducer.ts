import { searchCitySlice } from "@/features/search-city/store/searchCity";
import { searchCityTemp } from "@/features/search-city/store/searchCityTemp";
import { coordinatesSlice } from "@/features/weather/store/coordinatesSlice";
import { hourlyTemp } from "@/features/weather/store/hourlyTemp";
import { locationNameSlice } from "@/features/weather/store/locationNameSlice";
import { weeklyTemp } from "@/features/weather/store/weeklyTemp";
import { combineReducers } from "@reduxjs/toolkit";

export const rootReducer = combineReducers({
  coordinates: coordinatesSlice.reducer,
  weeklyTemp: weeklyTemp.reducer,
  hourlyTemp: hourlyTemp.reducer,
  locationName: locationNameSlice.reducer,
  searchCity: searchCitySlice.reducer,
  searchCityTemp: searchCityTemp.reducer,
});

export type RootState = ReturnType<typeof rootReducer>;
