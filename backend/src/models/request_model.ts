import { prisma } from "../prisma/prisma.js";
import type { DonorRequestFiltersType } from "../types/request_types.js";

class RequestModel {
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
}

export default RequestModel;
