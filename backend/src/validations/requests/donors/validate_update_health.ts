import * as z from "zod";
import {
  birthDateValidator,
  bloodTypeValidator,
  genderValidator,
  lastDonationDateValidator,
  medicalNotesValidator,
  weightValidator,
} from "../../zod_validation_utils.js";

// Every field can be null = "I don't know / prefer not to say"
const updateHealthValidator = z.strictObject({
  blood_type: bloodTypeValidator.nullable(),
  birth_date: birthDateValidator.nullable(),
  gender: genderValidator.nullable(),
  weight_kg: weightValidator.nullable(),
  medical_notes: medicalNotesValidator.nullable(),
  last_donation_date: lastDonationDateValidator.nullable(),
  id: z.number(), // added by tokenMiddleware
});

type updateHealthDto = z.infer<typeof updateHealthValidator>;

export type { updateHealthDto };

export default updateHealthValidator;
