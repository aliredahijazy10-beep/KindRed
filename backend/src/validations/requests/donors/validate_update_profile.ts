import * as z from "zod";
import {
  cityValidator,
  fullNameValidator,
  phoneValidator,
} from "../../zod_validation_utils.js";

const updateProfileValidator = z.strictObject({
  full_name: fullNameValidator,
  phone: phoneValidator,
  city: cityValidator,
  id: z.number(), // added by tokenMiddleware
});

type updateProfileDto = z.infer<typeof updateProfileValidator>;

export type { updateProfileDto };

export default updateProfileValidator;
