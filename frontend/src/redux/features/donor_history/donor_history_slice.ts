import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { donorHistoryInitialState } from "../../../types/redux/donor_history";
import { getDonorHistoryApi } from "../../../utils/apis/responses/get_donor_history_apis";
import { clearState } from "../../store/clear_state";

const initialState: donorHistoryInitialState = {
  loading: true, // nothing loaded yet
  error: null,
  responses: [],
  summary: null,
};

const getDonorHistory = createAsyncThunk(
  "donorHistory/getDonorHistory",
  getDonorHistoryApi,
);

const donorHistorySlice = createSlice({
  name: "donorHistory",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getDonorHistory.pending, (state) => {
      state.loading = true;
    });

    builder.addCase(getDonorHistory.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.status == "error") {
        state.error = action.payload.text || "Something went wrong";
        return;
      }
      state.error = null;
      state.responses = action.payload.responses ?? [];
      state.summary = action.payload.summary ?? null;
    });

    builder.addCase(clearState, () => initialState);
  },
});

export default donorHistorySlice.reducer;
export { getDonorHistory };
