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

const phoneValidator = z
  .number()
  .min(8, "Phone number must be of 8 digits")
  .max(8, "Phone number must be of 8 digits");

const email = z.string()

export {
  fullNameValidator,
  email,
  passwordValidator,
  confirmPasswordValidator,
  cityValidator,
  phoneValidator,
};
