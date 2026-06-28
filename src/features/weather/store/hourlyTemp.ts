import { createAsyncThunk } from "@reduxjs/toolkit";
import { normolizeTempData } from "../lib/normolizeTempData";
import { RootState } from "@/app/store/rootReducer";
import { weatherApi } from "@/entities/weather/api";
import { createCustomSlice } from "@/shared/lib/createCustomSlice";
import { Coordinates } from "@/shared/types/Coordinates";
import { DayInfo } from "@/shared/types/DayInfo";
import { HourlyTemp } from "@/shared/types/HourlyTemp";

export const fetchHourlyData = createAsyncThunk(
  "fetch/hourlyTemp",
  async (currentDay: DayInfo, { getState, rejectWithValue }) => {
    const state = getState() as RootState;
    const { latitude, longitude } = state.coordinates.data as Coordinates;
    try {
      const hourlyData = await weatherApi.hourly(latitude, longitude);

      return normolizeTempData(hourlyData, "hourly") as HourlyTemp[];
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Unknown error",
      );
    }
  },
);

export const hourlyTemp = createCustomSlice<HourlyTemp, DayInfo>(
  "hourlyTemp",
  fetchHourlyData,
);
export const { actions } = hourlyTemp;
export default hourlyTemp.reducer;
