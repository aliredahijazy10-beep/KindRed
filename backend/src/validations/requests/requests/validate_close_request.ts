import * as z from "zod";
import { closeRequestStatusValidator } from "../../zod_validation_utils.js";

// { "status": "fulfilled" }  or  { "status": "cancelled" }
const closeRequestValidator = z.strictObject({
  status: closeRequestStatusValidator,
  id: z.number(), // added by tokenMiddleware
});

type closeRequestDto = z.infer<typeof closeRequestValidator>;

export type { closeRequestDto };

export default closeRequestValidator;
