import { prisma } from "../prisma/prisma.js";
import type {
  UpdateHealthType,
  UpdateProfileType,
} from "../types/donor_types.js";

class DonorModel {
  // The donor row + the account fields we show (never the password hash)
  public static async getDonorWithUser(user_id: number) {
    return await prisma.donor.findUnique({
      where: { user_id },
      include: {
        user: {
          select: {
            full_name: true,
            email: true,
            phone_nb: true,
            created_at: true,
          },
        },
      },
    });
  }

  public static async updateHealth(donor_id: number, data: UpdateHealthType) {
    return await prisma.donor.update({
      where: { id: donor_id },
      data,
    });
  }

  // Name + phone live in "users", city lives in "donors":
  // one nested update changes both tables
  public static async updateProfile(user_id: number, data: UpdateProfileType) {
    return await prisma.user.update({
      where: { id: user_id },
      data: {
        full_name: data.full_name,
        phone_nb: data.phone,
        donor: { update: { city: data.city } },
      },
    });
  }

  public static async updatePassword(user_id: number, password_hash: string) {
    return await prisma.user.update({
      where: { id: user_id },
      data: { password_hash },
    });
  }
}

export default DonorModel;
