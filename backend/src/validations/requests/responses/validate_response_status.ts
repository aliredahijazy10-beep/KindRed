import * as z from "zod";
import { responseDecisionValidator } from "../../zod_validation_utils.js";

// { "status": "accepted" | "rejected" | "donated" }
const responseStatusValidator = z.strictObject({
  status: responseDecisionValidator,
  id: z.number(), // added by tokenMiddleware
});

type responseStatusDto = z.infer<typeof responseStatusValidator>;

export type { responseStatusDto };

export default responseStatusValidator;
