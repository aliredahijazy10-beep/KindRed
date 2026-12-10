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

export {
  loginPasswordValidator,
  adminPasswordValidator,
  fullNameValidator,
  emailValidator,
  passwordValidator,
  confirmPasswordValidator,
  cityValidator,
  phoneValidator,
};
