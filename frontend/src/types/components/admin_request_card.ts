import type { adminRequestType } from "../apis/requests/admin_requests";

type adminRequestCardProps = {
  request: adminRequestType;
  onView: () => void;
};

export type { adminRequestCardProps };
