import { prisma } from "../prisma/prisma.js";
import type { ResponseStatus } from "../generated/prisma/client.js";

class ResponseModel {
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
