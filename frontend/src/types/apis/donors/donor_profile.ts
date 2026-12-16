import type { bloodType } from "../requests/donor_requests";

type genderType = "male" | "female";

// What GET /donors/me sends back
type donorProfileType = {
  full_name: string;
  email: string;
  phone: string;
  member_since: string;
  city: string;
  blood_type: bloodType | null;
  birth_date: string | null;
  gender: genderType | null;
  weight_kg: number | null;
  medical_notes: string | null;
  last_donation_date: string | null;
};

type getMyDonorResponseType = {
  status: "success" | "error";
  text?: string;
  unauthorized?: boolean; // true → not signed in as a donor
  donor?: donorProfileType;
};

// Used by the three "save" calls (health, profile, password)
type saveResponseType = {
  status: "success" | "error";
  text: string;
  unauthorized?: boolean;
};

export type {
  genderType,
  donorProfileType,
  getMyDonorResponseType,
  saveResponseType,
};
