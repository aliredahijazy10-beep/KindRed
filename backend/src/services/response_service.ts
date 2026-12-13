import RequestModel from "../models/request_model.js";
import ResponseModel from "../models/response_model.js";
import type { ResponseStatus } from "../generated/prisma/client.js";

// Which status a response can move to, from each status
const ALLOWED_CHANGES: Record<ResponseStatus, ResponseStatus[]> = {
  pending: ["accepted", "rejected"],
  accepted: ["donated", "rejected"],
  rejected: ["accepted"],
  donated: [], // final
  cancelled: [], // the donor withdrew
};

class ResponseService {
  public static async updateResponseStatus(
    user_id: number,
    response_id: number,
    new_status: "accepted" | "rejected" | "donated",
  ): Promise<200 | 400 | 403 | 404 | 500> {
    const admin = await RequestModel.getAdminByUserId(user_id);
    if (!admin) {
      return 403; // not an admin
    }

    const response = await ResponseModel.getResponseById(response_id);
    if (!response) {
      return 404;
    }

    if (response.request.admin_id != admin.id) {
      return 403; // another admin's request
    }

    if (!ALLOWED_CHANGES[response.status].includes(new_status)) {
      return 400; // e.g. pending → donated
    }

    if (new_status == "accepted" && response.request.status != "open") {
      return 400; // can't accept donors for a closed request
    }

    if (new_status == "donated") {
      await ResponseModel.markDonated(response_id, response.donor_id);
      return 200;
    }

    const result = await ResponseModel.updateResponseStatus(
      response_id,
      new_status,
    );
    return result ? 200 : 500;
  }
}

export default ResponseService;
