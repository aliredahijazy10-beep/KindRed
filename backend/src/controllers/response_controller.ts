import { type Request, type Response } from "express";
import ResponseService from "../services/response_service.js";
import type { responseStatusDto } from "../validations/requests/responses/validate_response_status.js";

class ResponseController {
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
