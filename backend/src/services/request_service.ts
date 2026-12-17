import RequestModel from "../models/request_model.js";
import type {
  Requests,
  RequestStatus,
  ResponseStatus,
} from "../generated/prisma/client.js";
import type {
  AdminRequestType,
  CreateRequestType,
  DonorRequestFiltersType,
  DonorRequestType,
  RequestResponderType,
} from "../types/request_types.js";
import ResponseModel from "../models/response_model.js";

type DonorRequestsResultType = {
  requests: DonorRequestType[];
  cities: string[];
};

class RequestService {
  // ---------------- Donor ----------------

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
    if (existing && existing.status == "cancelled") {
      // they withdrew earlier and changed their mind: reuse the same row
      await ResponseModel.updateResponseStatus(existing.id, "pending");
      return 201;
    }
    if (existing) {
      return 409; // already responded
    }

    await RequestModel.createResponse(request_id, donor.id);
    return 201;
  }

  // ---------------- Admin ----------------

  // Turns a database row + its response statuses into one admin card
  private static toAdminRequest(
    row: Requests,
    statuses: { status: ResponseStatus }[],
  ): AdminRequestType {
    return {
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
      updated_at: row.updated_at,
      responses: {
        total: statuses.length,
        pending: statuses.filter((r) => r.status == "pending").length,
        accepted: statuses.filter((r) => r.status == "accepted").length,
        donated: statuses.filter((r) => r.status == "donated").length,
      },
    };
  }

  // Finds the request and checks it belongs to this admin
  private static async getOwnedRequest(
    user_id: number,
    request_id: number,
  ): Promise<Requests | 403 | 404> {
    const admin = await RequestModel.getAdminByUserId(user_id);
    if (!admin) {
      return 403; // not an admin
    }

    const request = await RequestModel.getRequestById(request_id);
    if (!request) {
      return 404;
    }

    if (request.admin_id != admin.id) {
      return 403; // another admin's request
    }

    return request;
  }

  public static async getAdminRequests(
    user_id: number,
    status?: RequestStatus,
  ): Promise<AdminRequestType[] | 403> {
    const admin = await RequestModel.getAdminByUserId(user_id);
    if (!admin) {
      return 403;
    }

    const rows = await RequestModel.getAdminRequests(admin.id, status);
    return rows.map((row) =>
      RequestService.toAdminRequest(row, row.responded_requests),
    );
  }

  public static async createRequest(
    user_id: number,
    data: CreateRequestType,
  ): Promise<{ id: number } | 403> {
    const admin = await RequestModel.getAdminByUserId(user_id);
    if (!admin) {
      return 403;
    }

    const request = await RequestModel.createRequest(admin.id, data);
    return { id: request.id };
  }

  public static async getRequestResponses(
    user_id: number,
    request_id: number,
  ): Promise<
    | { request: AdminRequestType; responders: RequestResponderType[] }
    | 403
    | 404
  > {
    const request = await RequestService.getOwnedRequest(user_id, request_id);
    if (request == 403 || request == 404) {
      return request;
    }

    const rows = await RequestModel.getRequestResponses(request_id);
    const responders: RequestResponderType[] = rows.map((row) => ({
      response_id: row.id,
      status: row.status,
      responded_at: row.responded_at,
      donor_name: row.donor.user.full_name,
      email: row.donor.user.email,
      phone: row.donor.user.phone_nb,
      blood_type: row.donor.blood_type,
      city: row.donor.city,
      last_donation_date: row.donor.last_donation_date,
    }));

    return {
      request: RequestService.toAdminRequest(request, rows),
      responders,
    };
  }

  public static async closeRequest(
    user_id: number,
    request_id: number,
    status: "fulfilled" | "cancelled",
  ): Promise<200 | 400 | 403 | 404 | 500> {
    const request = await RequestService.getOwnedRequest(user_id, request_id);
    if (request == 403 || request == 404) {
      return request;
    }

    if (request.status != "open") {
      return 400; // already closed
    }

    const result = await RequestModel.updateRequestStatus(request_id, status);
    return result ? 200 : 500;
  }
}

export default RequestService;
