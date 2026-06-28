import { findCoordsByCity } from "@/services/location.service";
import { SearchCity } from "@/shared/types/SearchCity";
import { State } from "@/shared/types/State";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: State<SearchCity> = {
  data: {
    latitude: null,
    longitude: null,
    country: null,
    city: null,
    timezone: null,
  },
  loader: false,
  error: null,
};

export const fetchNewLocation = createAsyncThunk(
  "fetch/newLocation",
  async (city: string, { rejectWithValue }) => {
    try {
      const newCityCoords = await findCoordsByCity(city);
      const formattedData = {
        latitude: newCityCoords.latitude,
        longitude: newCityCoords.longitude,
        country: newCityCoords.country,
        city: city,
        timezone: newCityCoords.timezone,
      };

      return formattedData;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Unknown error",
      );
    }
  },
);

export const searchCitySlice = createSlice({
  name: "searchCity",
  initialState,
  reducers: {
    setData(state, action: PayloadAction<SearchCity>) {
      state.data = action.payload;
      state.error = null;
    },
    setError(state, action) {
      state.error = (action.payload as string) ?? "Unknown error";
    },
  },
  extraReducers(builder) {
    builder.addCase(fetchNewLocation.pending, (state) => {
      state.error = null;
      state.loader = true;
    });
    builder.addCase(
      fetchNewLocation.fulfilled,
      (state, action: PayloadAction<SearchCity>) => {
        state.data = action.payload;
        state.error = null;
        state.loader = false;
      },
    );
    builder.addCase(fetchNewLocation.rejected, (state, action) => {
      state.error = (action.payload as string) ?? "Unknown error";
      state.loader = false;
    });
  },
});

export const { actions } = searchCitySlice;
export default searchCitySlice.reducer;
