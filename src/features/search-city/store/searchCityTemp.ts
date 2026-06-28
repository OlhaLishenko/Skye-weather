import { RootState } from "@/app/store/rootReducer";
import { weatherApi } from "@/entities/weather/api";
import { normolizeTempData } from "@/features/weather/lib/normolizeTempData";
import { createCustomSlice } from "@/shared/lib/createCustomSlice";
import { WeeklyTemp } from "@/shared/types/WeeklyTemp";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const fetchNewCityTemp = createAsyncThunk(
  "fetch/newCityTemp",
  async (_, { getState, rejectWithValue }) => {
    try {
      const state = getState() as RootState;
      const { latitude, longitude, timezone } = state.searchCity.data;

      const currentWeeklyTemp = await weatherApi.weekly(
        latitude,
        longitude,
        timezone,
      );

      return normolizeTempData(currentWeeklyTemp, "weekly") as WeeklyTemp[];
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Unknown error",
      );
    }
  },
);

export const searchCityTemp = createCustomSlice(
  "searchCityTemp",
  fetchNewCityTemp,
);

export const { actions } = searchCityTemp;
export default searchCityTemp.reducer;
