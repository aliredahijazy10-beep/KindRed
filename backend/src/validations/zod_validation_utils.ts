import * as z from "zod";

// Auth
const fullNameValidator = z.string().min(3).max(20);
const emailValidator = z.email();
const phoneValidator = z.coerce.string().min(6).max(20); // coerce: accepts 70123456 or "70123456"
const cityValidator = z.string().min(3).max(15);
const passwordValidator = z.string().min(8).max(20);

export {
  fullNameValidator,
  emailValidator,
  phoneValidator,
  cityValidator,
  passwordValidator,
};
