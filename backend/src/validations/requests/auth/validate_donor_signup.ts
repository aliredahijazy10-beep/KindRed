import * as z from "zod";
import {
  fullNameValidator,
  emailValidator,
  phoneValidator,
  cityValidator,
  passwordValidator,
} from "../../zod_validation_utils.js";

const donorSignUpValidator = z.strictObject({
  fullName: fullNameValidator,
  email: emailValidator,
  phone: phoneValidator,
  city: cityValidator,
  password: passwordValidator,
});

type donorSignUpDto = z.infer<typeof donorSignUpValidator>;

export type { donorSignUpDto };

export default donorSignUpValidator;
