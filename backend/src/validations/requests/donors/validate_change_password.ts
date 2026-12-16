import * as z from "zod";
import {
  loginPasswordValidator,
  passwordValidator,
} from "../../zod_validation_utils.js";

const changePasswordValidator = z
  .strictObject({
    current_password: loginPasswordValidator,
    new_password: passwordValidator,
    confirm_password: passwordValidator,
    id: z.number(), // added by tokenMiddleware
  })
  .refine((data) => data.new_password === data.confirm_password, {
    error: "Passwords don't match",
    path: ["confirm_password"],
  })
  .refine((data) => data.new_password !== data.current_password, {
    error: "Choose a password different from your current one",
    path: ["new_password"],
  });

type changePasswordDto = z.infer<typeof changePasswordValidator>;

export type { changePasswordDto };

export default changePasswordValidator;
