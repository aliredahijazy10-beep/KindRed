import * as z from "zod";
import {
  fullNameValidator,
  phoneValidator,
  positionValidator,
  workCityValidator,
} from "../../zod_validation_utils";

const updateAdminProfileValidator = z.strictObject({
  full_name: fullNameValidator,
  phone: phoneValidator,
  position: positionValidator,
  work_city: workCityValidator,
});

type updateAdminProfileDto = z.infer<typeof updateAdminProfileValidator>;

export type { updateAdminProfileDto };

export default updateAdminProfileValidator;
