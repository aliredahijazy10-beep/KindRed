import * as z from "zod";
import { response_idValidator } from "../../zod_validation_utils.js";

// /responses/:response_id
const responseParamsValidator = z.strictObject({
  response_id: response_idValidator,
});

type response_idDto = z.infer<typeof responseParamsValidator>;

export type { response_idDto };

export default responseParamsValidator;