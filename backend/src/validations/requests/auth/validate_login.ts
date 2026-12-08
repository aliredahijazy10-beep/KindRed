import * as z from "zod";
import { emailValidator, passwordValidator } from "../../zod_validation_utils.js";

const loginValidator = z.strictObject({
  email: emailValidator,
  password: passwordValidator,
});

type loginDto = z.infer<typeof loginValidator>;

export type { loginDto };

export default loginValidator;