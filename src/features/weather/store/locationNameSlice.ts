import { RootState } from "@/app/store/rootReducer";
import { locationApi } from "@/entities/location/api";
import { LocationName } from "@/shared/types/LocationName";
import { State } from "@/shared/types/State";
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: State<LocationName> = {
  data: {
    city: null,
    country: null,
  },
  loader: false,
  error: null,
};

export const loadCurrentLocationName = createAsyncThunk(
  "loadCurrentLocationName/fetch",
  async (_, { getState, rejectWithValue }) => {
    try {
      const state = getState() as RootState;
      const coordinates = state.coordinates;
      const { latitude, longitude } = coordinates.data;

      const data = await locationApi.cityByCoords(latitude, longitude);
      return data;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Unknown error",
      );
    }
  },
);

export const locationNameSlice = createSlice({
  name: "locationName",
  initialState,
  reducers: {
    set(state, action: PayloadAction<string>) {
      state.data.city = action.payload;
      state.data.country = null;
    },
  },
  extraReducers(builder) {
    builder.addCase(loadCurrentLocationName.pending, (state) => {
      state.loader = true;
    });
    builder.addCase(
      loadCurrentLocationName.fulfilled,
      (state, action: PayloadAction<LocationName>) => {
        state.data.city = action.payload.city;
        state.data.country = action.payload.country;
        state.error = null;
        state.loader = false;
      },
    );
    builder.addCase(loadCurrentLocationName.rejected, (state, action) => {
      state.error = (action.payload as string) ?? "Unknown location";
      state.loader = false;
    });
  },
});

export const { actions } = locationNameSlice;
export default locationNameSlice.reducer;
