import RequestModel from "../models/request_model.js";
import ResponseModel from "../models/response_model.js";
import type { ResponseStatus } from "../generated/prisma/client.js";
import type {
  DonorHistoryType,
  DonorResponseType,
} from "../types/response_types.js";

// Which status a response can move to, from each status
const ALLOWED_CHANGES: Record<ResponseStatus, ResponseStatus[]> = {
  pending: ["accepted", "rejected"],
  accepted: ["donated", "rejected"],
  rejected: ["accepted"],
  donated: [], // final
  cancelled: [], // the donor withdrew
};

class ResponseService {
  // ---------------- Donor ----------------

  public static async getDonorHistory(
    user_id: number,
  ): Promise<DonorHistoryType | 403> {
    const donor = await RequestModel.getDonorByUserId(user_id);
    if (!donor) {
      return 403; // only donors have a history
    }

    const rows = await ResponseModel.getDonorResponses(donor.id);

    // flatten: one simple object per response
    const responses: DonorResponseType[] = rows.map((row) => ({
      response_id: row.id,
      status: row.status,
      responded_at: row.responded_at,
      request_id: row.request.id,
      patient_name: row.request.patient_name,
      blood_type: row.request.blood_type,
      city: row.request.city,
      hospital_name: row.request.hospital_name,
      units_needed: row.request.units_needed,
      needed_by_date: row.request.needed_by_date,
      urgency: row.request.urgency,
      request_status: row.request.status,
      created_by: row.request.admin.user.full_name,
      organization: row.request.admin.organization,
    }));

    return {
      responses,
      summary: {
        total: responses.length,
        active: responses.filter(
          (r) => r.status == "pending" || r.status == "accepted",
        ).length,
        donated: responses.filter((r) => r.status == "donated").length,
        last_donation_date: donor.last_donation_date,
      },
    };
  }

  // The donor takes back "I can help" (pending or accepted → cancelled)
  public static async withdrawResponse(
    user_id: number,
    response_id: number,
  ): Promise<200 | 400 | 403 | 404 | 500> {
    const donor = await RequestModel.getDonorByUserId(user_id);
    if (!donor) {
      return 403;
    }

    const response = await ResponseModel.getResponseById(response_id);
    if (!response) {
      return 404;
    }

    if (response.donor_id != donor.id) {
      return 403; // someone else's response
    }

    if (response.status != "pending" && response.status != "accepted") {
      return 400; // already donated, rejected or withdrawn
    }

    if (response.request.status != "open") {
      return 400; // the request is already closed
    }

    const result = await ResponseModel.updateResponseStatus(
      response_id,
      "cancelled",
    );
    return result ? 200 : 500;
  }

  // ---------------- Admin ----------------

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
