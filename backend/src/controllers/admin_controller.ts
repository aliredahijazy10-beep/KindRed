import { type Request, type Response } from "express";
import AdminService from "../services/admin_service.js";
import type { UserJwtPayloadType } from "../types/user_types.js";
import type { createAdminDto } from "../validations/requests/admins/validate_create_admin.js";
import type { updateAdminProfileDto } from "../validations/requests/admins/validate_update_admin_profile.js";
import type { changeAdminPasswordDto } from "../validations/requests/admins/validate_change_admin_password.js";

class AdminController {
  // GET /admins/me
  public static getMyAdmin = async (
    req: Request,
    res: Response,
  ): Promise<void> => {
    const { id }: UserJwtPayloadType = req.body; // from tokenMiddleware

    const result = await AdminService.getMyAdmin(id);

    if (result == 403) {
      res.status(result).json({
        message: "Only admins can view this page",
      });
      return;
    }

    res.status(200).json({
      admin: result,
    });
  };

  // GET /admins/team
  public static getTeam = async (
    req: Request,
    res: Response,
  ): Promise<void> => {
    const { id }: UserJwtPayloadType = req.body;

    const result = await AdminService.getTeam(id);

    if (result == 403) {
      res.status(result).json({
        message: "Only admins can view the team",
      });
      return;
    }

    res.status(200).json({
      team: result,
    });
  };

  // POST /admins/team
  public static createAdmin = async (
    req: Request,
    res: Response,
  ): Promise<void> => {
    const { id, ...data }: createAdminDto = req.body;

    const result = await AdminService.createAdmin(id, data);

    if (result == 403) {
      res.status(result).json({
        message: "Only admins can add team members",
      });
      return;
    }

    if (result == 409) {
      res.status(result).json({
        message:
          "This email or phone number is already used by another account",
      });
      return;
    }

    res.status(201).json({
      message: `${data.full_name} was added to your team`,
      temporary_password: result.temporary_password, // shown ONCE on the page
    });
  };

  // PUT /admins/me/profile
  public static updateProfile = async (
    req: Request,
    res: Response,
  ): Promise<void> => {
    const { id, ...data }: updateAdminProfileDto = req.body;

    const result = await AdminService.updateProfile(id, data);

    if (result == 403) {
      res.status(result).json({
        message: "Only admins can update this profile",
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
      full_name: data.full_name,
    });
  };

  // PUT /admins/me/password
  public static changePassword = async (
    req: Request,
    res: Response,
  ): Promise<void> => {
    const { id, current_password, new_password }: changeAdminPasswordDto =
      req.body;

    const result = await AdminService.changePassword(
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
      // 400, not 401: 401 would make the frontend think the admin is signed out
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

export default AdminController;
