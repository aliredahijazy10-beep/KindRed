import { configureStore } from "@reduxjs/toolkit";
import adminRequestsReducer from "../features/admin_requests/admin_requests_slice";
import donorRequestsReducer from "../features/donor_requests/donor_requests_slice";

const store = configureStore({
  reducer: {
    adminRequests: adminRequestsReducer,
    donorRequests: donorRequestsReducer,
  },
});

export default store;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
