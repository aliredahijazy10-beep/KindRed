import type {
  bloodType,
  requestStatusType,
  responseStatusType,
  urgencyType,
} from "./donor_requests";

type responseCountsType = {
  total: number;
  pending: number;
  accepted: number;
  donated: number;
};

type adminRequestType = {
  id: number;
  patient_name: string;
  blood_type: bloodType;
  city: string;
  hospital_name: string;
  units_needed: number;
  needed_by_date: string;
  urgency: urgencyType;
  status: requestStatusType;
  created_at: string;
  updated_at: string; // when it was closed
  responses: responseCountsType;
};

type requestResponderType = {
  response_id: number;
  status: responseStatusType;
  responded_at: string;
  donor_name: string;
  email: string;
  phone: string;
  blood_type: bloodType | null;
  city: string;
  last_donation_date: string | null;
};

// "" = all statuses
type adminStatusFilterType = requestStatusType | "";

type getAdminRequestsResponseType = {
  status: "success" | "error";
  text?: string;
  unauthorized?: boolean; // true → not signed in as an admin
  requests?: adminRequestType[];
};

type createRequestResponseType = {
  status: "success" | "error";
  text: string;
  unauthorized?: boolean;
  id?: number; // the new request's id
};

type getRequestResponsesResponseType = {
  status: "success" | "error";
  text?: string;
  unauthorized?: boolean;
  request?: adminRequestType;
  responders?: requestResponderType[];
};

// used by "close request" and "update response"
type adminActionResponseType = {
  status: "success" | "error";
  text: string;
  unauthorized?: boolean;
};

export type {
  responseCountsType,
  adminRequestType,
  requestResponderType,
  adminStatusFilterType,
  getAdminRequestsResponseType,
  createRequestResponseType,
  getRequestResponsesResponseType,
  adminActionResponseType,
};
