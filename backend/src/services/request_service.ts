import RequestModel from "../models/request_model.js";
import type {
  DonorRequestFiltersType,
  DonorRequestType,
} from "../types/request_types.js";

type DonorRequestsResultType = {
  requests: DonorRequestType[];
  cities: string[];
};

class RequestService {
  public static async getDonorRequests(
    user_id: number,
    filters: DonorRequestFiltersType,
  ): Promise<DonorRequestsResultType | 403> {
    // only donors have this page
    const donor = await RequestModel.getDonorByUserId(user_id);
    if (!donor) {
      return 403;
    }

    const rows = await RequestModel.getOpenRequests(donor.id, filters);
    const cities = await RequestModel.getOpenRequestCities();

    // flatten the nested Prisma result into simple cards for the frontend
    const requests: DonorRequestType[] = rows.map((row) => ({
      id: row.id,
      patient_name: row.patient_name,
      blood_type: row.blood_type,
      city: row.city,
      hospital_name: row.hospital_name,
      units_needed: row.units_needed,
      needed_by_date: row.needed_by_date,
      urgency: row.urgency,
      status: row.status,
      created_at: row.created_at,
      created_by: row.admin.user.full_name,
      organization: row.admin.organization,
      my_response: row.responded_requests[0]?.status ?? null,
    }));

    return { requests, cities };
  }

  public static async respondToRequest(
    user_id: number,
    request_id: number,
  ): Promise<201 | 400 | 403 | 404 | 409> {
    const donor = await RequestModel.getDonorByUserId(user_id);
    if (!donor) {
      return 403; // not a donor
    }

    const request = await RequestModel.getRequestById(request_id);
    if (!request) {
      return 404; // no such request
    }

    if (request.status !== "open") {
      return 400; // completed / cancelled / expired
    }

    const existing = await RequestModel.getResponse(request_id, donor.id);
    if (existing) {
      return 409; // already responded
    }

    await RequestModel.createResponse(request_id, donor.id);
    return 201;
  }
}

export default RequestService;
