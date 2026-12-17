import { randomBytes } from "crypto";
import AdminModel from "../models/admin_model.js";
import UserModel from "../models/user_model.js";
import BcryptUtils from "../utils/bcrypt_utils.js";
import type {
  AdminProfileType,
  CreateAdminType,
  TeamMemberType,
  UpdateAdminProfileType,
} from "../types/admin_types.js";

class AdminService {
  public static async getMyAdmin(
    user_id: number,
  ): Promise<AdminProfileType | 403> {
    const admin = await AdminModel.getAdminWithUser(user_id);
    if (!admin) {
      return 403; // donors have no admin row
    }

    return {
      full_name: admin.user.full_name,
      email: admin.user.email,
      phone: admin.user.phone_nb,
      member_since: admin.user.created_at,
      organization: admin.organization,
      position: admin.position,
      work_city: admin.work_city,
    };
  }

  public static async getTeam(
    user_id: number,
  ): Promise<TeamMemberType[] | 403> {
    const me = await AdminModel.getAdminWithUser(user_id);
    if (!me) {
      return 403;
    }

    const team = await AdminModel.getTeam(me.organization);

    // flatten each row for the page
    return team.map((member) => ({
      user_id: member.user_id,
      full_name: member.user.full_name,
      email: member.user.email,
      phone: member.user.phone_nb,
      position: member.position,
      work_city: member.work_city,
      joined_at: member.user.created_at,
      requests_count: member._count.requests,
      is_pending: member.must_change_password,
    }));
  }

  public static async createAdmin(
    user_id: number,
    data: CreateAdminType,
  ): Promise<{ temporary_password: string } | 403 | 409> {
    const me = await AdminModel.getAdminWithUser(user_id);
    if (!me) {
      return 403;
    }

    // email and phone are unique: is either already used?
    const existing = await UserModel.getUser(undefined, data.email, data.phone);
    if (existing) {
      return 409;
    }

    // e.g. "Kr-4fQ9xT2bLmZa": the new admin changes it on first sign in
    const temporary_password = "Kr-" + randomBytes(9).toString("base64url");
    const password_hash = await BcryptUtils.hashPassword(temporary_password);

    await AdminModel.createAdmin(data, me.organization, password_hash);
    return { temporary_password };
  }

  public static async updateProfile(
    user_id: number,
    data: UpdateAdminProfileType,
  ): Promise<200 | 403 | 409> {
    const me = await AdminModel.getAdminWithUser(user_id);
    if (!me) {
      return 403;
    }

    const owner = await UserModel.getUser(undefined, undefined, data.phone);
    if (owner && owner.id != user_id) {
      return 409;
    }

    await AdminModel.updateProfile(user_id, data);
    return 200;
  }

  public static async changePassword(
    user_id: number,
    current_password: string,
    new_password: string,
  ): Promise<200 | 400 | 403> {
    const user = await UserModel.getUser(user_id);
    if (!user || user.role != "admin") {
      return 403;
    }

    const is_match = await BcryptUtils.comparePasswords(
      current_password,
      user.password_hash,
    );
    if (!is_match) {
      return 400;
    }

    const hashed_password = await BcryptUtils.hashPassword(new_password);
    await AdminModel.updatePassword(user_id, hashed_password);
    return 200;
  }
}

export default AdminService;
