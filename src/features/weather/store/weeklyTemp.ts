import { RootState } from "@/app/store/store";
import { weatherApi } from "@/entities/weather/api";
import { createCustomSlice } from "@/shared/lib/createCustomSlice";
import { Coordinates } from "@/shared/types/Coordinates";
import { WeeklyTemp } from "@/shared/types/WeeklyTemp";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { normolizeTempData } from "../lib/normolizeTempData";

export const fetchWeeklyData = createAsyncThunk(
  "fetch/weeklyTemp",
  async (_, { getState, rejectWithValue }) => {
    try {
      const state = getState() as RootState;
      const { latitude, longitude } = state.coordinates.data as Coordinates;
      const timezone = state.searchCity.data.timezone ?? "auto";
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

export const weeklyTemp = createCustomSlice<WeeklyTemp>(
  "weeklyTemp",
  fetchWeeklyData,
);
export const { actions } = weeklyTemp;
export default weeklyTemp.reducer;
