import * as z from "zod";

// Auth
const fullNameValidator = z.string().min(3).max(20);
const emailValidator = z.email();
const phoneValidator = z.coerce.string().min(6).max(20); // coerce: accepts 70123456 or "70123456"
const cityValidator = z.string().min(3).max(15);
const passwordValidator = z.string().min(8).max(20);
const adminPasswordValidator = z.string().min(12).max(50);
// Login only checks that a password was typed: the strength rules apply when it is created,
// and donors (max 20) and admins (max 50) have different limits.
const loginPasswordValidator = z
  .string()
  .min(1, "Password is required")
  .max(50);

// Admins
const positionValidator = z
  .string()
  .min(2, "Position must be at least 2 characters long")
  .max(40, "Position must be at most 40 characters long");
const workCityValidator = z
  .string()
  .min(2, "Work city must be at least 2 characters long")
  .max(30, "Work city must be at most 30 characters long");

// Requests
const bloodTypeValidator = z.enum(
  ["A_P", "A_N", "B_P", "B_N", "AB_P", "AB_N", "O_P", "O_N"],
  "Unknown blood type",
);
const urgencyValidator = z.enum(
  ["critical", "high", "standard"],
  "Unknown urgency level",
);
const requestCityValidator = z.string().min(1).max(30);
const request_idValidator = z.coerce
  .number("Invalid request id")
  .int("Invalid request id")
  .positive("Invalid request id"); // "12" from the URL → 12

// Admin: creating and managing requests
const patientNameValidator = z
  .string()
  .min(3, "Patient name must be at least 3 characters long")
  .max(50, "Patient name must be at most 50 characters long");
const hospitalNameValidator = z
  .string()
  .min(3, "Hospital name must be at least 3 characters long")
  .max(100, "Hospital name must be at most 100 characters long");
const unitsNeededValidator = z.coerce
  .number("Units must be a number")
  .int("Units must be a whole number")
  .min(1, "At least 1 unit is needed")
  .max(20, "At most 20 units per request");
const neededByDateValidator = z.coerce
  .date("Enter a valid date")
  .refine((date) => date > new Date(), "The date must be in the future");
const requestStatusValidator = z.enum(
  ["open", "fulfilled", "cancelled", "expired"],
  "Unknown request status",
);
const closeRequestStatusValidator = z.enum(
  ["fulfilled", "cancelled"],
  "Status must be fulfilled or cancelled",
);
const responseDecisionValidator = z.enum(
  ["accepted", "rejected", "donated"],
  "Status must be accepted, rejected or donated",
);
const response_idValidator = z.coerce
  .number("Invalid response id")
  .int("Invalid response id")
  .positive("Invalid response id");

// Donor: health details (all optional on the page, so the schemas use .nullable())
const genderValidator = z.enum(["male", "female"], "Unknown gender");
const birthDateValidator = z.coerce
  .date("Enter a valid birth date")
  .refine((date) => date < new Date(), "Birth date must be in the past");
const weightValidator = z.coerce
  .number("Weight must be a number")
  .min(30, "Weight must be at least 30 kg")
  .max(250, "Weight must be at most 250 kg");
const medicalNotesValidator = z
  .string()
  .max(500, "Medical notes must be at most 500 characters long");
const lastDonationDateValidator = z.coerce
  .date("Enter a valid date")
  .refine((date) => date <= new Date(), "Last donation can't be in the future");

export {
  loginPasswordValidator,
  fullNameValidator,
  emailValidator,
  phoneValidator,
  cityValidator,
  passwordValidator,
  adminPasswordValidator,
  bloodTypeValidator,
  urgencyValidator,
  requestCityValidator,
  request_idValidator,
  patientNameValidator,
  hospitalNameValidator,
  unitsNeededValidator,
  neededByDateValidator,
  requestStatusValidator,
  closeRequestStatusValidator,
  responseDecisionValidator,
  response_idValidator,
  genderValidator,
  birthDateValidator,
  weightValidator,
  medicalNotesValidator,
  lastDonationDateValidator,
  positionValidator,
  workCityValidator,
};
