import type { badgeTone } from "../types/components/badge";
import type {
  requestStatusType,
  responseStatusType,
  urgencyType,
} from "../types/apis/requests/donor_requests";

const URGENCY_TONES: Record<urgencyType, badgeTone> = {
  critical: "red",
  high: "amber",
  standard: "gray",
};

const REQUEST_STATUS_TONES: Record<requestStatusType, badgeTone> = {
  open: "green",
  fulfilled: "gray",
  cancelled: "gray",
  expired: "gray",
};

const RESPONSE_TONES: Record<responseStatusType, badgeTone> = {
  pending: "amber",
  accepted: "green",
  donated: "green",
  rejected: "gray",
  cancelled: "gray",
};

export { URGENCY_TONES, REQUEST_STATUS_TONES, RESPONSE_TONES };
