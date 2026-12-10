import * as z from "zod";
import { adminPasswordValidator } from "../../zod_validation_utils";

const setPasswordValidator = z
  .strictObject({
    new_password: adminPasswordValidator,
    confirm_password: adminPasswordValidator,
  })
  .refine((data) => data.new_password === data.confirm_password, {
    error: "Passwords don't match",
    path: ["confirm_password"],
  });

type setPasswordDto = z.infer<typeof setPasswordValidator>;

export type { setPasswordDto };

export default setPasswordValidator;
