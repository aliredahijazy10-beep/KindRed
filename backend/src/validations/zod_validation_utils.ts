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
const loginPasswordValidator = z.string().min(1, "Password is required").max(50);

export {
  loginPasswordValidator,
  fullNameValidator,
  emailValidator,
  phoneValidator,
  cityValidator,
  passwordValidator,
  adminPasswordValidator,
};
