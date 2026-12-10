import * as z from "zod";
import { emailValidator, loginPasswordValidator } from "../../zod_validation_utils.js";

const loginValidator = z.strictObject({
  email: emailValidator,
  password: loginPasswordValidator,
});

type loginDto = z.infer<typeof loginValidator>;

export type { loginDto };

export default loginValidator;