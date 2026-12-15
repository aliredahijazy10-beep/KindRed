import { prisma } from "../prisma/prisma.js";
import type { ResponseStatus } from "../generated/prisma/client.js";

class ResponseModel {

    // ---------------- Donor ----------------

  // Every response of one donor, newest first, with its request and the admin's name
  public static async getDonorResponses(donor_id: number) {
    return await prisma.response.findMany({
      where: { donor_id },
      orderBy: { responded_at: "desc" },
      include: {
        request: {
          include: {
            admin: {
              select: {
                organization: true,
                user: { select: { full_name: true } },
              },
            },
          },
        },
      },
    });
  }

  // ---------------- Admin + Donor ----------------
  
  // The response + the request it belongs to (to check the admin and the request status)
  public static async getResponseById(response_id: number) {
    return await prisma.response.findUnique({
      where: { id: response_id },
      include: {
        request: { select: { admin_id: true, status: true } },
      },
    });
  }

  public static async updateResponseStatus(
    response_id: number,
    status: ResponseStatus,
  ) {
    return await prisma.response.update({
      where: { id: response_id },
      data: { status },
    });
  }

  // "donated" changes TWO tables, so both updates run together:
  // if one fails, neither is saved (that's what a transaction means)
  public static async markDonated(response_id: number, donor_id: number) {
    return await prisma.$transaction([
      prisma.response.update({
        where: { id: response_id },
        data: { status: "donated" },
      }),
      prisma.donor.update({
        where: { id: donor_id },
        data: { last_donation_date: new Date() },
      }),
    ]);
  }
}

export default ResponseModel;
