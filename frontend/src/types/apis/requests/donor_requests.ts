type bloodType =
  | "A_P"
  | "A_N"
  | "B_P"
  | "B_N"
  | "AB_P"
  | "AB_N"
  | "O_P"
  | "O_N";
type urgencyType = "critical" | "high" | "standard";
type requestStatusType = "open" | "fulfilled" | "cancelled" | "expired";
type responseStatusType =
  | "pending"
  | "accepted"
  | "rejected"
  | "donated"
  | "cancelled";

type donorRequestType = {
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
  created_by: string;
  organization: string;
  my_response: responseStatusType | null;
};

// "" means "no filter" (All)
type donorRequestsFiltersType = {
  blood_type: bloodType | "";
  city: string;
  urgency: urgencyType | "";
};

type getDonorRequestsResponseType = {
  status: "success" | "error";
  text?: string;
  unauthorized?: boolean; // true → not signed in as a donor
  requests?: donorRequestType[];
  cities?: string[];
};

type respondToRequestResponseType = {
  status: "success" | "error";
  text: string;
  unauthorized?: boolean;
};

export type {
  bloodType,
  urgencyType,
  requestStatusType,
  responseStatusType,
  donorRequestType,
  donorRequestsFiltersType,
  getDonorRequestsResponseType,
  respondToRequestResponseType,
};
