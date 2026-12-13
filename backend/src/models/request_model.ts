import { prisma } from "../prisma/prisma.js";
import { Prisma, type RequestStatus } from "../generated/prisma/client.js";
import type {
  CreateRequestType,
  DonorRequestFiltersType,
} from "../types/request_types.js";

class RequestModel {

  // ---------------- Donor ----------------

  // The donor row that belongs to a logged-in user (null for admins)
  public static async getDonorByUserId(user_id: number) {
    return await prisma.donor.findUnique({
      where: { user_id },
    });
  }

  // Open requests + who created them + this donor's own response (if any)
  public static async getOpenRequests(
    donor_id: number,
    filters: DonorRequestFiltersType,
  ) {
    return await prisma.requests.findMany({
      where: {
        status: "open",
        // only add a filter when it has a value
        ...(filters.blood_type ? { blood_type: filters.blood_type } : {}),
        ...(filters.city ? { city: filters.city } : {}),
        ...(filters.urgency ? { urgency: filters.urgency } : {}),
      },
      orderBy: { created_at: "desc" },
      include: {
        admin: {
          select: {
            organization: true,
            user: { select: { full_name: true } },
          },
        },
        responded_requests: {
          where: { donor_id },
          select: { status: true },
        },
      },
    });
  }

  // Every city that has at least one open request (for the City dropdown)
  public static async getOpenRequestCities(): Promise<string[]> {
    const rows = await prisma.requests.findMany({
      where: { status: "open" },
      distinct: ["city"],
      select: { city: true },
      orderBy: { city: "asc" },
    });
    return rows.map((row) => row.city);
  }

  public static async getRequestById(request_id: number) {
    return await prisma.requests.findUnique({
      where: { id: request_id },
    });
  }

  public static async getResponse(request_id: number, donor_id: number) {
    // @@unique([request_id, donor_id]) in schema.prisma gives us this combined key
    return await prisma.response.findUnique({
      where: { request_id_donor_id: { request_id, donor_id } },
    });
  }

  public static async createResponse(request_id: number, donor_id: number) {
    return await prisma.response.create({
      data: { request_id, donor_id }, // status is "pending" by default
    });
  }

  // ---------------- Admin ----------------

  // The admin row that belongs to a logged-in user (null for donors)
  public static async getAdminByUserId(user_id: number) {
    return await prisma.admin.findUnique({
      where: { user_id },
    });
  }

  // This admin's requests, with the status of every response (for the counts)
  public static async getAdminRequests(
    admin_id: number,
    status?: RequestStatus,
  ) {
    return await prisma.requests.findMany({
      where: {
        admin_id,
        ...(status ? { status } : {}),
      },
      orderBy: { created_at: "desc" },
      include: {
        responded_requests: { select: { status: true } },
      },
    });
  }

  public static async createRequest(admin_id: number, data: CreateRequestType) {
    return await prisma.requests.create({
      data: { ...data, admin_id }, // status is "open" by default
    });
  }

  // Every donor who responded to one request, oldest response first
  public static async getRequestResponses(request_id: number) {
    return await prisma.response.findMany({
      where: { request_id },
      orderBy: { responded_at: "asc" },
      include: {
        donor: {
          select: {
            blood_type: true,
            city: true,
            last_donation_date: true,
            user: { select: { full_name: true, email: true, phone_nb: true } },
          },
        },
      },
    });
  }

  public static async updateRequestStatus(
    request_id: number,
    status: RequestStatus,
  ): Promise<boolean> {
    try {
      const result = await prisma.requests.update({
        where: { id: request_id },
        data: { status },
      });
      return !!result;
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2025"
      ) {
        return false;
      }
      throw error;
    }
  }
}

export default RequestModel;
