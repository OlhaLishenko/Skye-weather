import { locationApi } from "@/entities/location/api";
import { Coordinates } from "@/shared/types/Coordinates";
import { State } from "@/shared/types/State";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { LocationGeocodedLocation } from "expo-location";

const initialState: State<Coordinates> = {
  data: {
    latitude: null,
    longitude: null,
  },
  loader: true,
  error: null,
};

export const loadCoordinates = createAsyncThunk(
  "loadLocation",
  async () => await locationApi.currentGeo(),
);

export const coordinatesSlice = createSlice({
  name: "coordinates",
  initialState: initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(loadCoordinates.pending, (state) => {
      state.loader = true;
    });
    builder.addCase(
      loadCoordinates.fulfilled,
      (state, action: PayloadAction<LocationGeocodedLocation>) => {
        state.data.latitude = action.payload.latitude;
        state.data.longitude = action.payload.longitude;
        state.loader = false;
      },
    );
    builder.addCase(loadCoordinates.rejected, (state, action) => {
      state.loader = false;
      state.error = action.error.message ?? "Failed to find your location";
    });
  },
});

export const { actions } = coordinatesSlice;
export default coordinatesSlice.reducer;
