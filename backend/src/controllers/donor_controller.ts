import { type Request, type Response } from "express";
import DonorService from "../services/donor_service.js";
import type { UserJwtPayloadType } from "../types/user_types.js";
import type { updateHealthDto } from "../validations/requests/donors/validate_update_health.js";
import type { updateProfileDto } from "../validations/requests/donors/validate_update_profile.js";
import type { changePasswordDto } from "../validations/requests/donors/validate_change_password.js";

class DonorController {
  // GET /donors/me
  public static getMyDonor = async (
    req: Request,
    res: Response,
  ): Promise<void> => {
    const { id }: UserJwtPayloadType = req.body; // from tokenMiddleware

    const result = await DonorService.getMyDonor(id);

    if (result == 403) {
      res.status(result).json({
        message: "Only donors can view this page",
      });
      return;
    }

    res.status(200).json({
      donor: result,
    });
  };

  // PUT /donors/me/health
  public static updateHealth = async (
    req: Request,
    res: Response,
  ): Promise<void> => {
    const { id, ...data }: updateHealthDto = req.body;

    const result = await DonorService.updateHealth(id, data);

    if (result == 403) {
      res.status(result).json({
        message: "Only donors can update health details",
      });
      return;
    }

    res.status(result).json({
      message: "Health details saved",
    });
  };

  // PUT /donors/me/profile
  public static updateProfile = async (
    req: Request,
    res: Response,
  ): Promise<void> => {
    const { id, ...data }: updateProfileDto = req.body;

    const result = await DonorService.updateProfile(id, data);

    if (result == 403) {
      res.status(result).json({
        message: "Only donors can update this profile",
      });
      return;
    }

    if (result == 409) {
      res.status(result).json({
        message: "This phone number is already used by another account",
      });
      return;
    }

    res.status(result).json({
      message: "Profile updated",
      full_name: data.full_name, // the frontend updates its name cookie
    });
  };

  // PUT /donors/me/password
  public static changePassword = async (
    req: Request,
    res: Response,
  ): Promise<void> => {
    const { id, current_password, new_password }: changePasswordDto = req.body;

    const result = await DonorService.changePassword(
      id,
      current_password,
      new_password,
    );

    if (result == 403) {
      res.status(result).json({
        message: "Action not allowed",
      });
      return;
    }

    if (result == 400) {
      // 400, not 401: 401 would make the frontend think the user is signed out
      res.status(result).json({
        message: "Your current password is not correct",
      });
      return;
    }

    res.status(result).json({
      message: "Password changed",
    });
  };
}

export default DonorController;
