import type { adminRequestType } from "../apis/requests/admin_requests";

type adminRequestsInitialState = {
  loading: boolean;
  error: string | null;
  requests: adminRequestType[];
};

export type { adminRequestsInitialState };
