import type { donorRequestType } from "../apis/requests/donor_requests";

type requestCardProps = {
  request: donorRequestType;
  onHelp: () => void;
  loading?: boolean; // true while "I can help" is being sent
};

export type { requestCardProps };