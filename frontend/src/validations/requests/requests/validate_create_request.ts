import * as z from "zod";
import {
  bloodTypeValidator,
  hospitalNameValidator,
  neededByDateValidator,
  patientNameValidator,
  requestCityValidator,
  unitsNeededValidator,
  urgencyValidator,
} from "../../zod_validation_utils";

const createRequestValidator = z.strictObject({
  patient_name: patientNameValidator,
  blood_type: bloodTypeValidator,
  city: requestCityValidator,
  hospital_name: hospitalNameValidator,
  units_needed: unitsNeededValidator,
  needed_by_date: neededByDateValidator,
  urgency: urgencyValidator,
});

type createRequestDto = z.infer<typeof createRequestValidator>;

export type { createRequestDto };

export default createRequestValidator;
