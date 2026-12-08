import * as z from "zod";
import {
  fullNameValidator,
  emailValidator,
  passwordValidator,
  confirmPasswordValidator,
  cityValidator,
  phoneValidator,
} from "../../zod_validation_utils";

const CreateAccountValidator = z
  .strictObject({
    fullName: fullNameValidator,
    email:emailValidator,
    phone: phoneValidator,
    city: cityValidator,
    password: passwordValidator,
    confirmPassword: confirmPasswordValidator,
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: "Password dont match",
    path: ["confirmPassword"],
  });

type createAccountDto = z.infer<typeof CreateAccountValidator>;

export type { createAccountDto };

export default CreateAccountValidator;
