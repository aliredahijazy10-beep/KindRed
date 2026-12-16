import * as z from "zod";
import {
  cityValidator,
  fullNameValidator,
  phoneValidator,
} from "../../zod_validation_utils";

const updateProfileValidator = z.strictObject({
  full_name: fullNameValidator,
  phone: phoneValidator,
  city: cityValidator,
});

type updateProfileDto = z.infer<typeof updateProfileValidator>;

export type { updateProfileDto };

export default updateProfileValidator;
