import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type {
  donorRequestsInitialState,
  updateMyResponsePayloadType,
} from "../../../types/redux/donor_requests";
import type { donorRequestsFiltersType } from "../../../types/apis/requests/donor_requests";
import { getDonorRequestsApi } from "../../../utils/apis/requests/get_donor_requests_apis";
import { clearState } from "../../store/clear_state";

const NO_FILTERS: donorRequestsFiltersType = {
  blood_type: "",
  city: "",
  urgency: "",
};

const initialState: donorRequestsInitialState = {
  loading: true, 
  error: null,
  requests: [],
  cities: [],
  filters: NO_FILTERS,
};

const getDonorRequests = createAsyncThunk(
  "donorRequests/getDonorRequests",
  getDonorRequestsApi, // receives the filters
);

const donorRequestsSlice = createSlice({
  name: "donorRequests",
  initialState,
  reducers: {
    updateFilters: (state, action: PayloadAction<donorRequestsFiltersType>) => {
      state.filters = action.payload;
    },
    // after "I can help" (pending) or "Withdraw" (cancelled)
    updateMyResponseInState: (
      state,
      action: PayloadAction<updateMyResponsePayloadType>,
    ) => {
      state.requests = state.requests.map((request) => {
        if (request.id != action.payload.request_id) return request;
        return { ...request, my_response: action.payload.my_response };
      });
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getDonorRequests.pending, (state) => {
      state.loading = true;
    });

    builder.addCase(getDonorRequests.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.status == "error") {
        state.error = action.payload.text || "Something went wrong";
        return;
      }
      state.error = null;
      state.requests = action.payload.requests ?? [];
      state.cities = action.payload.cities ?? [];
    });

    builder.addCase(clearState, () => initialState);
  },
});

export default donorRequestsSlice.reducer;
export { getDonorRequests, NO_FILTERS };
export const { updateFilters, updateMyResponseInState } =
  donorRequestsSlice.actions;
