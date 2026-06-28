import {
  AsyncThunk,
  AsyncThunkConfig,
  createSlice,
  PayloadAction,
} from "@reduxjs/toolkit";
import { castDraft } from "immer";
import { State } from "../types/State";

export const defaultInitialState = <T>(): State<T[]> => ({
  data: [],
  loader: false,
  error: null,
});

export function createCustomSlice<T, A = void>(
  sliceName: string,
  asyncThunk: AsyncThunk<T[], A, AsyncThunkConfig>,
  initialState: State<T[]> = defaultInitialState<T>(),
) {
  return createSlice({
    name: `${sliceName}`,
    initialState: initialState,
    reducers: {
      setData(state, action: PayloadAction<T[]>) {
        state.data = castDraft(action.payload);
        state.error = null;
      },
      setError(state, action) {
        state.error = (action.payload as string) ?? "Can not load data";
      },
    },
    extraReducers(builder) {
      builder.addCase(asyncThunk.pending, (state) => {
        state.loader = true;
      });
      builder.addCase(
        asyncThunk.fulfilled,
        (state, action: PayloadAction<T[]>) => {
          state.data = castDraft(action.payload);
          state.loader = false;
          state.error = null;
        },
      );
      builder.addCase(asyncThunk.rejected, (state, action) => {
        state.loader = false;
        state.error = (action.payload as string) ?? "Can not load data";
        state.data = [];
      });
    },
  });
}
