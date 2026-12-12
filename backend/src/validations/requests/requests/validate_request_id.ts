import * as z from "zod";
import { request_idValidator } from "../../zod_validation_utils.js";

// /requests/:request_id/...
const requestParamsValidator = z.strictObject({
  request_id: request_idValidator,
});

type request_idDto = z.infer<typeof requestParamsValidator>;

export type { request_idDto };

export default requestParamsValidator;