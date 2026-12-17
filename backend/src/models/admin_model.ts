import { prisma } from "../prisma/prisma.js";
import type {
  CreateAdminType,
  UpdateAdminProfileType,
} from "../types/admin_types.js";

class AdminModel {
  // The admin row + the account fields we show (never the password hash)
  public static async getAdminWithUser(user_id: number) {
    return await prisma.admin.findUnique({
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

  // Every admin of one organization, oldest first, with how many requests each created
  public static async getTeam(organization: string) {
    return await prisma.admin.findMany({
      where: { organization },
      orderBy: { id: "asc" },
      include: {
        user: {
          select: {
            full_name: true,
            email: true,
            phone_nb: true,
            created_at: true,
          },
        },
        _count: { select: { requests: true } },
      },
    });
  }

  // Same nested create as create_first_admin.ts
  public static async createAdmin(
    data: CreateAdminType,
    organization: string,
    password_hash: string,
  ) {
    return await prisma.user.create({
      data: {
        full_name: data.full_name,
        email: data.email,
        phone_nb: data.phone,
        password_hash,
        role: "admin",
        admin: {
          create: {
            organization,
            position: data.position,
            work_city: data.work_city,
            // must_change_password is true by default
          },
        },
      },
    });
  }

  // name + phone live in "users", position + work city live in "admins"
  public static async updateProfile(
    user_id: number,
    data: UpdateAdminProfileType,
  ) {
    return await prisma.user.update({
      where: { id: user_id },
      data: {
        full_name: data.full_name,
        phone_nb: data.phone,
        admin: {
          update: { position: data.position, work_city: data.work_city },
        },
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

export default AdminModel;
