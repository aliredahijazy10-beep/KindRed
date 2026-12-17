import type {
  BloodType,
  RequestStatus,
  ResponseStatus,
  Urgency,
} from "../generated/prisma/client.js";

// ---------------- Donor ----------------

// Filters a donor can use on the Requests page (all optional)
type DonorRequestFiltersType = {
  blood_type?: BloodType | undefined;
  city?: string | undefined;
  urgency?: Urgency | undefined;
};

// One request card, as the donor sees it
type DonorRequestType = {
  id: number;
  patient_name: string;
  blood_type: BloodType;
  city: string;
  hospital_name: string;
  units_needed: number;
  needed_by_date: Date;
  urgency: Urgency;
  status: RequestStatus;
  created_at: Date;
  created_by: string; // admin's full name
  organization: string; // admin's organization
  my_response: ResponseStatus | null; // this donor's response, if any
};

// ---------------- Admin ----------------

// How many donors responded, and how many are at each step
type ResponseCountsType = {
  total: number;
  pending: number;
  accepted: number;
  donated: number;
};

// One request in the admin's list
type AdminRequestType = {
  id: number;
  patient_name: string;
  blood_type: BloodType;
  city: string;
  hospital_name: string;
  units_needed: number;
  needed_by_date: Date;
  urgency: Urgency;
  status: RequestStatus;
  created_at: Date;
  updated_at: Date; // when the request was last changed (closed)
  responses: ResponseCountsType;
};

// What an admin sends to create a request
type CreateRequestType = {
  patient_name: string;
  blood_type: BloodType;
  city: string;
  hospital_name: string;
  units_needed: number;
  needed_by_date: Date;
  urgency: Urgency;
};

// One donor who answered "I can help" (with contact details for the admin)
type RequestResponderType = {
  response_id: number;
  status: ResponseStatus;
  responded_at: Date;
  donor_name: string;
  email: string;
  phone: string;
  blood_type: BloodType | null;
  city: string;
  last_donation_date: Date | null;
};

export type {
  DonorRequestFiltersType,
  DonorRequestType,
  ResponseCountsType,
  AdminRequestType,
  CreateRequestType,
  RequestResponderType,
};
