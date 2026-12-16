import * as z from "zod";
import {
  birthDateValidator,
  bloodTypeValidator,
  genderValidator,
  lastDonationDateValidator,
  medicalNotesValidator,
  weightValidator,
} from "../../zod_validation_utils";

// null = left empty on the form
const updateHealthValidator = z.strictObject({
  blood_type: bloodTypeValidator.nullable(),
  birth_date: birthDateValidator.nullable(),
  gender: genderValidator.nullable(),
  weight_kg: weightValidator.nullable(),
  medical_notes: medicalNotesValidator.nullable(),
  last_donation_date: lastDonationDateValidator.nullable(),
});

type updateHealthDto = z.infer<typeof updateHealthValidator>;

export type { updateHealthDto };

export default updateHealthValidator;
