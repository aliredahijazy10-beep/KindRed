import * as z from "zod";
import {
  adminPasswordValidator,
  loginPasswordValidator,
} from "../../zod_validation_utils.js";

// Same idea as the donor one, but admins use the stronger 12-50 rule
const changeAdminPasswordValidator = z
  .strictObject({
    current_password: loginPasswordValidator,
    new_password: adminPasswordValidator,
    confirm_password: adminPasswordValidator,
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

type changeAdminPasswordDto = z.infer<typeof changeAdminPasswordValidator>;

export type { changeAdminPasswordDto };

export default changeAdminPasswordValidator;
