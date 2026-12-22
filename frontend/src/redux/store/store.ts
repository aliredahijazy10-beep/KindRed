import { configureStore } from "@reduxjs/toolkit";
import adminRequestsReducer from "../features/admin_requests/admin_requests_slice";

const store = configureStore({
  reducer: {
    adminRequests: adminRequestsReducer,
  },
});

export default store;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
