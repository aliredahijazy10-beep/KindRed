import type { BloodType, Gender } from "../generated/prisma/client.js";

// Everything the Health and Profile pages show
type DonorProfileType = {
  // account (users table)
  full_name: string;
  email: string;
  phone: string;
  member_since: Date;
  // donor (donors table)
  city: string;
  blood_type: BloodType | null;
  birth_date: Date | null;
  gender: Gender | null;
  weight_kg: number | null;
  medical_notes: string | null;
  last_donation_date: Date | null;
};

type UpdateHealthType = {
  blood_type: BloodType | null;
  birth_date: Date | null;
  gender: Gender | null;
  weight_kg: number | null;
  medical_notes: string | null;
  last_donation_date: Date | null;
};

type UpdateProfileType = {
  full_name: string;
  phone: string;
  city: string;
};

export type { DonorProfileType, UpdateHealthType, UpdateProfileType };
