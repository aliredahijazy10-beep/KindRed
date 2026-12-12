import type {
  BloodType,
  RequestStatus,
  ResponseStatus,
  Urgency,
} from "../generated/prisma/client.js";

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

export type { DonorRequestFiltersType, DonorRequestType };
