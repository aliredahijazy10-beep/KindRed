import * as z from "zod";

const fullNameValidator = z
  .string()
  .min(3, "Full name must be at least 3 characters long")
  .max(20, "Full name must be at most 20 characters long");

const passwordValidator = z
  .string()
  .min(8, "Password must be at least 8 characters long")
  .max(20, "Password must be at most 20 characters long");

const confirmPasswordValidator = z
  .string()
  .min(8, "Confirm password must be at least 8 characters long")
  .max(20, "Confirm password must be at most 20 characters long");

const cityValidator = z
  .string()
  .min(3, "City must be at least 3 characters long")
  .max(15, "City must be at most 15 characters long");

const phoneValidator = z.string().min(6).max(20);

const emailValidator = z.email("Enter a valid email address");

// Login only checks that a password was typed (donor and admin limits differ)
const loginPasswordValidator = z
  .string()
  .min(1, "Password is required")
  .max(50, "Password must be at most 50 characters long");

// Admins choose a stronger personal password
const adminPasswordValidator = z
  .string()
  .min(12, "Password must be at least 12 characters long")
  .max(50, "Password must be at most 50 characters long");

// Admin: create a request
const patientNameValidator = z
  .string()
  .min(3, "Patient name must be at least 3 characters long")
  .max(50, "Patient name must be at most 50 characters long");

const hospitalNameValidator = z
  .string()
  .min(3, "Hospital name must be at least 3 characters long")
  .max(100, "Hospital name must be at most 100 characters long");

const requestCityValidator = z
  .string()
  .min(2, "Enter the city")
  .max(30, "City must be at most 30 characters long");

const bloodTypeValidator = z.enum(
  ["A_P", "A_N", "B_P", "B_N", "AB_P", "AB_N", "O_P", "O_N"],
  "Choose a blood type",
);

const urgencyValidator = z.enum(
  ["critical", "high", "standard"],
  "Choose an urgency level",
);

const unitsNeededValidator = z.coerce
  .number("Units must be a number")
  .int("Units must be a whole number")
  .min(1, "At least 1 unit is needed")
  .max(20, "At most 20 units per request");

const neededByDateValidator = z.coerce
  .date("Choose the date and time")
  .refine((date) => date > new Date(), "The date must be in the future");

// Donor: health details
const genderValidator = z.enum(["male", "female"], "Choose a gender");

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

// Admins
const positionValidator = z
  .string()
  .min(2, "Position must be at least 2 characters long")
  .max(40, "Position must be at most 40 characters long");

const workCityValidator = z
  .string()
  .min(2, "Work city must be at least 2 characters long")
  .max(30, "Work city must be at most 30 characters long");

export {
  loginPasswordValidator,
  adminPasswordValidator,
  fullNameValidator,
  emailValidator,
  passwordValidator,
  confirmPasswordValidator,
  cityValidator,
  phoneValidator,
  patientNameValidator,
  hospitalNameValidator,
  requestCityValidator,
  bloodTypeValidator,
  urgencyValidator,
  unitsNeededValidator,
  neededByDateValidator,
  genderValidator,
  birthDateValidator,
  weightValidator,
  medicalNotesValidator,
  lastDonationDateValidator,
  positionValidator,
  workCityValidator,
};
