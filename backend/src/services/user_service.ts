import UserModel from "../models/user_model.js";
import type { UserType } from "../types/user_types.js";
import BcryptUtils from "../utils/bcrypt_utils.js";
import JwtUtils from "../utils/token_utils.js";
import type { LoginResponseDtoType } from "../types/responses/user_responses.js";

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

  public static async donorLogin(
    email: string,
    password: string,
  ): Promise<LoginResponseDtoType | 401> {
    const user: UserType | null = await UserModel.getUser(undefined, email);
    if (!user || user.role !== "user") {
      return 401;
    }

    const password_result = await BcryptUtils.comparePasswords(
      password,
      user.password_hash,
    );

    if (!password_result) {
      return 401;
    }

    return {
      full_name: user.full_name,
      token: JwtUtils.signToken({
        id: user.id,
      }),
    };
  }
}

export default UserService;
