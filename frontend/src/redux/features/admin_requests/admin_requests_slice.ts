import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { adminRequestsInitialState } from "../../../types/redux/admin_requests";
import type { adminRequestType } from "../../../types/apis/requests/admin_requests";
import { getAdminRequestsApi } from "../../../utils/apis/requests/get_admin_requests_apis";
import { clearState } from "../../store/clear_state";

const initialState: adminRequestsInitialState = {
  loading: true,
  error: null,
  requests: [],
};

const getAdminRequests = createAsyncThunk(
  "adminRequests/getAdminRequests",
  () => getAdminRequestsApi(""),
);

const adminRequestsSlice = createSlice({
  name: "adminRequests",
  initialState,
  reducers: {
    // after "Publish request": newest first, so it goes at the start
    addRequestToState: (state, action: PayloadAction<adminRequestType>) => {
      state.requests.unshift(action.payload);
    },
    // after accepting a donor, marking a donation or closing a request
    updateRequestInState: (state, action: PayloadAction<adminRequestType>) => {
      state.requests = state.requests.map((request) =>
        request.id == action.payload.id ? action.payload : request,
      );
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getAdminRequests.pending, (state) => {
      state.loading = true;
    });

    // api files never throw: they return status "success" or "error"
    builder.addCase(getAdminRequests.fulfilled, (state, action) => {
      state.loading = false;
      if (action.payload.status == "error") {
        state.error = action.payload.text || "Something went wrong";
        return;
      }
      state.error = null;
      state.requests = action.payload.requests ?? [];
    });

    builder.addCase(clearState, () => initialState);
  },
});

export default adminRequestsSlice.reducer;
export { getAdminRequests };
export const { addRequestToState, updateRequestInState } =
  adminRequestsSlice.actions;
