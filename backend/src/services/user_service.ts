import UserModel from "../models/user_model.js";
import type { UserType } from "../types/user_types.js";
import BcryptUtils from "../utils/bcrypt_utils.js";
import JwtUtils from "../utils/token_utils.js";
import type {
  AdminLoginResponseDtoType,
  LoginResponseDtoType,
} from "../types/responses/user_responses.js";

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

  public static async adminLogin(
    email: string,
    password: string,
  ): Promise<AdminLoginResponseDtoType | 401> {
    const user = await UserModel.getAdminByEmail(email); // user + its admin row
    if (!user || user.role !== "admin" || !user.admin) {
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
      must_change_password: user.admin.must_change_password,
      token: JwtUtils.signToken({ id: user.id }),
    };
  }

  public static async adminSetPassword(
    id: number,
    new_password: string,
  ): Promise<200 | 400 | 404 | 500> {
    // 1. the user from the token must exist and be an admin
    const user = await UserModel.getAdminById(id);
    if (!user || user.role !== "admin" || !user.admin) {
      return 404;
    }

    // 2. the new password must be different from the current (temporary) one
    const is_same_password = await BcryptUtils.comparePasswords(
      new_password,
      user.password_hash,
    );
    if (is_same_password) {
      return 400;
    }

    // 3. save the new hash and clear the "must change password" flag
    const hashed_password = await BcryptUtils.hashPassword(new_password);
    const result = await UserModel.updateAdminPassword(id, hashed_password);

    // 4. done
    return result ? 200 : 500;
  }
}

export default UserService;
