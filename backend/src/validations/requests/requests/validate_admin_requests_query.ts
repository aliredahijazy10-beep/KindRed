import * as z from "zod";
import { requestStatusValidator } from "../../zod_validation_utils.js";

// ?status=open  (optional: no status = all requests)
const adminRequestsQueryValidator = z.strictObject({
  status: requestStatusValidator.optional(),
});

type adminRequestsQueryDto = z.infer<typeof adminRequestsQueryValidator>;

export type { adminRequestsQueryDto };

export default adminRequestsQueryValidator;