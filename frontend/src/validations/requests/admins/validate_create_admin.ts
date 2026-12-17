import * as z from "zod";
import {
  emailValidator,
  fullNameValidator,
  phoneValidator,
  positionValidator,
  workCityValidator,
} from "../../zod_validation_utils";

const createAdminValidator = z.strictObject({
  full_name: fullNameValidator,
  email: emailValidator,
  phone: phoneValidator,
  position: positionValidator,
  work_city: workCityValidator,
});

type createAdminDto = z.infer<typeof createAdminValidator>;

export type { createAdminDto };

export default createAdminValidator;
