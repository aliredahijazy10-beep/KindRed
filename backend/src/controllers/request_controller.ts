import { type Request, type Response } from "express";
import RequestService from "../services/request_service.js";
import type { UserJwtPayloadType } from "../types/user_types.js";
import type { donorRequestsQueryDto } from "../validations/requests/requests/validate_donor_requests_query.js";
import type { adminRequestsQueryDto } from "../validations/requests/requests/validate_admin_requests_query.js";
import type { createRequestDto } from "../validations/requests/requests/validate_create_request.js";
import type { closeRequestDto } from "../validations/requests/requests/validate_close_request.js";

class RequestController {

  // ---------------- Donor ----------------

  // GET /requests/donor?blood_type=A_P&city=London&urgency=critical
  public static getDonorRequests = async (
    req: Request,
    res: Response,
  ): Promise<void> => {
    const { id }: UserJwtPayloadType = req.body; // from tokenMiddleware
    const { blood_type, city, urgency } = req.query as donorRequestsQueryDto;

    const result = await RequestService.getDonorRequests(id, {
      blood_type,
      city,
      urgency,
    });

    if (result == 403) {
      res.status(result).json({
        message: "Only donors can view this page",
      });
      return;
    }

    res.status(200).json({
      message: "Requests returned successfully",
      requests: result.requests,
      cities: result.cities,
    });
  };

  // POST /requests/:request_id/respond
  public static respondToRequest = async (
    req: Request,
    res: Response,
  ): Promise<void> => {
    const { id }: UserJwtPayloadType = req.body;
    const request_id = Number(req.params.request_id);

    const result = await RequestService.respondToRequest(id, request_id);

    if (result == 403) {
      res.status(result).json({
        message: "Only donors can respond to requests",
      });
      return;
    }

    if (result == 404) {
      res.status(result).json({
        message: "Request not found",
      });
      return;
    }

    if (result == 400) {
      res.status(result).json({
        message: "This request is no longer accepting responses",
      });
      return;
    }

    if (result == 409) {
      res.status(result).json({
        message: "You already responded to this request",
      });
      return;
    }

    res.status(result).json({
      message: "Thank you! The care team will review your response.",
    });
  };

  // ---------------- Admin ----------------

  // GET /requests/admin?status=open
  public static getAdminRequests = async (
    req: Request,
    res: Response,
  ): Promise<void> => {
    const { id }: UserJwtPayloadType = req.body;
    const { status } = req.query as adminRequestsQueryDto;

    const result = await RequestService.getAdminRequests(id, status);

    if (result == 403) {
      res.status(result).json({
        message: "Only the care team can view this page",
      });
      return;
    }

    res.status(200).json({
      message: "Requests returned successfully",
      requests: result,
    });
  };

  // POST /requests
  public static createRequest = async (
    req: Request,
    res: Response,
  ): Promise<void> => {
    const { id, ...data }: createRequestDto = req.body; // id = the admin's user id

    const result = await RequestService.createRequest(id, data);

    if (result == 403) {
      res.status(result).json({
        message: "Only the care team can create requests",
      });
      return;
    }

    res.status(201).json({
      message: "Request created",
      id: result.id,
    });
  };

  // GET /requests/:request_id/responses
  public static getRequestResponses = async (
    req: Request,
    res: Response,
  ): Promise<void> => {
    const { id }: UserJwtPayloadType = req.body;
    const request_id = Number(req.params.request_id);

    const result = await RequestService.getRequestResponses(id, request_id);

    if (result == 403) {
      res.status(result).json({
        message: "Action not allowed",
      });
      return;
    }

    if (result == 404) {
      res.status(result).json({
        message: "Request not found",
      });
      return;
    }

    res.status(200).json({
      request: result.request,
      responders: result.responders,
    });
  };

  // PUT /requests/:request_id/status   body: { status: "fulfilled" | "cancelled" }
  public static closeRequest = async (
    req: Request,
    res: Response,
  ): Promise<void> => {
    const { id, status }: closeRequestDto = req.body;
    const request_id = Number(req.params.request_id);

    const result = await RequestService.closeRequest(id, request_id, status);

    if (result == 403) {
      res.status(result).json({
        message: "Action not allowed",
      });
      return;
    }

    if (result == 404) {
      res.status(result).json({
        message: "Request not found",
      });
      return;
    }

    if (result == 400) {
      res.status(result).json({
        message: "This request is already closed",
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
        status == "fulfilled"
          ? "Request marked as fulfilled"
          : "Request cancelled",
    });
  };
}

export default RequestController;
