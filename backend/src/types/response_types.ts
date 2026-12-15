import type {
  BloodType,
  RequestStatus,
  ResponseStatus,
  Urgency,
} from "../generated/prisma/client.js";

// One of the donor's responses, with the request it was for
type DonorResponseType = {
  response_id: number;
  status: ResponseStatus; // this donor's response
  responded_at: Date;
  request_id: number;
  patient_name: string;
  blood_type: BloodType;
  city: string;
  hospital_name: string;
  units_needed: number;
  needed_by_date: Date;
  urgency: Urgency;
  request_status: RequestStatus; // the request itself (open, fulfilled...)
  created_by: string; // admin's full name
  organization: string;
};

// The numbers at the top of the page
type DonorHistorySummaryType = {
  total: number; // every response
  active: number; // pending + accepted
  donated: number;
  last_donation_date: Date | null;
};

type DonorHistoryType = {
  responses: DonorResponseType[];
  summary: DonorHistorySummaryType;
};

export type { DonorResponseType, DonorHistorySummaryType, DonorHistoryType };
