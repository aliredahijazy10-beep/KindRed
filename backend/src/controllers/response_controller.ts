import { type Request, type Response } from "express";
import ResponseService from "../services/response_service.js";
import type { responseStatusDto } from "../validations/requests/responses/validate_response_status.js";
import type { UserJwtPayloadType } from "../types/user_types.js";

class ResponseController {
  // ---------------- Donor ----------------

  // GET /responses/donor
  public static getDonorHistory = async (
    req: Request,
    res: Response,
  ): Promise<void> => {
    const { id }: UserJwtPayloadType = req.body; // from tokenMiddleware

    const result = await ResponseService.getDonorHistory(id);

    if (result == 403) {
      res.status(result).json({
        message: "Only donors can view this page",
      });
      return;
    }

    res.status(200).json({
      message: "History returned successfully",
      responses: result.responses,
      summary: result.summary,
    });
  };

  // PUT /responses/:response_id/withdraw
  public static withdrawResponse = async (
    req: Request,
    res: Response,
  ): Promise<void> => {
    const { id }: UserJwtPayloadType = req.body;
    const response_id = Number(req.params.response_id);

    const result = await ResponseService.withdrawResponse(id, response_id);

    if (result == 403) {
      res.status(result).json({
        message: "Action not allowed",
      });
      return;
    }

    if (result == 404) {
      res.status(result).json({
        message: "Response not found",
      });
      return;
    }

    if (result == 400) {
      res.status(result).json({
        message: "This response can no longer be withdrawn",
      });
      return;
    }

    if (result == 500) {
      res.status(result).json({
        message: "Internal Server Error",
      });
      return;
    }

    res.status(result).json({
      message:
        "Your response was withdrawn. Thank you for letting the care team know.",
    });
  };

  // ---------------- Admin ----------------

  // PUT /responses/:response_id   body: { status: "accepted" | "rejected" | "donated" }
  public static updateResponseStatus = async (
    req: Request,
    res: Response,
  ): Promise<void> => {
    const { id, status }: responseStatusDto = req.body;
    const response_id = Number(req.params.response_id);

    const result = await ResponseService.updateResponseStatus(
      id,
      response_id,
      status,
    );

    if (result == 403) {
      res.status(result).json({
        message: "Action not allowed",
      });
      return;
    }

    if (result == 404) {
      res.status(result).json({
        message: "Response not found",
      });
      return;
    }

    if (result == 400) {
      res.status(result).json({
        message: "This change isn't possible for this response",
      });
      return;
    }

    if (result == 500) {
      res.status(result).json({
        message: "Internal Server Error",
      });
      return;
    }

    res.status(result).json({
      message: "Response updated",
    });
  };
}

export default ResponseController;
