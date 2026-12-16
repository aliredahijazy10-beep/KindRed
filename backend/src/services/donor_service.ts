import DonorModel from "../models/donor_model.js";
import UserModel from "../models/user_model.js";
import BcryptUtils from "../utils/bcrypt_utils.js";
import type {
  DonorProfileType,
  UpdateHealthType,
  UpdateProfileType,
} from "../types/donor_types.js";

class DonorService {
  public static async getMyDonor(
    user_id: number,
  ): Promise<DonorProfileType | 403> {
    const donor = await DonorModel.getDonorWithUser(user_id);
    if (!donor) {
      return 403; // admins have no donor row
    }

    // flatten the two tables into one object
    return {
      full_name: donor.user.full_name,
      email: donor.user.email,
      phone: donor.user.phone_nb,
      member_since: donor.user.created_at,
      city: donor.city,
      blood_type: donor.blood_type,
      birth_date: donor.birth_date,
      gender: donor.gender,
      weight_kg: donor.weight_kg,
      medical_notes: donor.medical_notes,
      last_donation_date: donor.last_donation_date,
    };
  }

  public static async updateHealth(
    user_id: number,
    data: UpdateHealthType,
  ): Promise<200 | 403> {
    const donor = await DonorModel.getDonorWithUser(user_id);
    if (!donor) {
      return 403;
    }

    await DonorModel.updateHealth(donor.id, data);
    return 200;
  }

  public static async updateProfile(
    user_id: number,
    data: UpdateProfileType,
  ): Promise<200 | 403 | 409> {
    const donor = await DonorModel.getDonorWithUser(user_id);
    if (!donor) {
      return 403;
    }

    // phone numbers are unique: is this one used by ANOTHER account?
    const owner = await UserModel.getUser(undefined, undefined, data.phone);
    if (owner && owner.id != user_id) {
      return 409;
    }

    await DonorModel.updateProfile(user_id, data);
    return 200;
  }

  public static async changePassword(
    user_id: number,
    current_password: string,
    new_password: string,
  ): Promise<200 | 400 | 403> {
    const user = await UserModel.getUser(user_id);
    if (!user || user.role != "user") {
      return 403; // only donors use this page
    }

    // prove it's really them before changing the password
    const is_match = await BcryptUtils.comparePasswords(
      current_password,
      user.password_hash,
    );
    if (!is_match) {
      return 400;
    }

    const hashed_password = await BcryptUtils.hashPassword(new_password);
    await DonorModel.updatePassword(user_id, hashed_password);
    return 200;
  }
}

export default DonorService;
