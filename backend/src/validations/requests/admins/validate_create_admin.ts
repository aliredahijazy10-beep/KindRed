import * as z from "zod";
import {
  emailValidator,
  fullNameValidator,
  phoneValidator,
  positionValidator,
  workCityValidator,
} from "../../zod_validation_utils.js";

// The new admin joins the SAME organization as the admin who adds them,
// and the server makes their temporary password, so neither is sent here.
const createAdminValidator = z.strictObject({
  full_name: fullNameValidator,
  email: emailValidator,
  phone: phoneValidator,
  position: positionValidator,
  work_city: workCityValidator,
  id: z.number(), // added by tokenMiddleware
});

type createAdminDto = z.infer<typeof createAdminValidator>;

export type { createAdminDto };

export default createAdminValidator;
