import UserModel from "../models/user_model.js";
import type { UserType } from "../types/user_types.js";
import BcryptUtils from "../utils/bcrypt_utils.js";

class UserService {
  public static async donorSignUp(
    fullName: string,
    email: string,
    phone: string,
    city: string,
    password: string,
  ): Promise<201 | 403 | 500> {
    const user: UserType | null = await UserModel.getUser(
      undefined,
      email,
      phone,
    );
    if (user) {
      return 403;
    }

    const hashed_password = await BcryptUtils.hashPassword(password);
    const result = await UserModel.createDonor(
      fullName,
      email,
      phone,
      city,
      hashed_password,
    );
    if (!result) {
      return 500;
    }
    return 201;
  }
}

export default UserService;
