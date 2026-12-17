import * as z from "zod";
import {
  fullNameValidator,
  phoneValidator,
  positionValidator,
  workCityValidator,
} from "../../zod_validation_utils.js";

const updateAdminProfileValidator = z.strictObject({
  full_name: fullNameValidator,
  phone: phoneValidator,
  position: positionValidator,
  work_city: workCityValidator,
  id: z.number(), // added by tokenMiddleware
});

type updateAdminProfileDto = z.infer<typeof updateAdminProfileValidator>;

export type { updateAdminProfileDto };

export default updateAdminProfileValidator;
