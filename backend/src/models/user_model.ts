import { prisma } from "../prisma/prisma.js";
import type { UserType } from "../types/user_types.js";
import type { Prisma } from "../generated/prisma/client.js";

class UserModel {
  private static async getUserById(id: number): Promise<UserType | null> {
    const user = await prisma.user.findUnique({
      where: {
        id,
      },
    });
    return user;
  }

  private static async getUserByEmailOrPhone(
    email?: string,
    phone?: string,
  ): Promise<UserType | null> {
    const user = await prisma.user.findFirst({
      where: {
        OR: [{ email: email ?? "" }, { phone_nb: phone ?? "" }],
      },
    });
    return user;
  }

  public static async getUser(
    id?: number,
    email?: string,
    phone?: string,
  ): Promise<UserType | null> {
    if (!id && !email && !phone) {
      throw new Error("id, email or phone must be provided");
    }

    if (id) {
      return await this.getUserById(id);
    }

    return await this.getUserByEmailOrPhone(email, phone);
  }

  public static async createDonor(
    fullName: string,
    email: string,
    phone: string,
    city: string,
    password: string,
    donorDetails: Omit<Prisma.DonorCreateWithoutUserInput, "city"> = {},
  ): Promise<boolean> {
    const result = await prisma.user.create({
      data: {
        full_name: fullName,
        email,
        phone_nb: phone,
        password_hash: password,
        role: "user", // from your Role enum: user | admin
        donor: {
          create: { city, ...donorDetails },
        },
      },
    });

    return Boolean(result?.id);
  }
}

export default UserModel;
