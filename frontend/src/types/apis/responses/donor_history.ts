import type {
  bloodType,
  requestStatusType,
  responseStatusType,
  urgencyType,
} from "../requests/donor_requests";

type donorResponseType = {
  response_id: number;
  status: responseStatusType; // my response
  responded_at: string;
  request_id: number;
  patient_name: string;
  blood_type: bloodType;
  city: string;
  hospital_name: string;
  units_needed: number;
  needed_by_date: string;
  urgency: urgencyType;
  request_status: requestStatusType; // the request itself
  created_by: string;
  organization: string;
};

type donorHistorySummaryType = {
  total: number;
  active: number;
  donated: number;
  last_donation_date: string | null;
};

type getDonorHistoryResponseType = {
  status: "success" | "error";
  text?: string;
  unauthorized?: boolean; // true → not signed in as a donor
  responses?: donorResponseType[];
  summary?: donorHistorySummaryType;
};

type withdrawResponseResponseType = {
  status: "success" | "error";
  text: string;
  unauthorized?: boolean;
};

export type {
  donorResponseType,
  donorHistorySummaryType,
  getDonorHistoryResponseType,
  withdrawResponseResponseType,
};
