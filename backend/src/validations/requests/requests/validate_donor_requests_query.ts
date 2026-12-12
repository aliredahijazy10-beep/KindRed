import * as z from "zod";
import {
  bloodTypeValidator,
  requestCityValidator,
  urgencyValidator,
} from "../../zod_validation_utils.js";

// ?blood_type=A_P&city=London&urgency=critical  (every filter is optional)
const donorRequestsQueryValidator = z.strictObject({
  blood_type: bloodTypeValidator.optional(),
  city: requestCityValidator.optional(),
  urgency: urgencyValidator.optional(),
});

type donorRequestsQueryDto = z.infer<typeof donorRequestsQueryValidator>;

export type { donorRequestsQueryDto };

export default donorRequestsQueryValidator;