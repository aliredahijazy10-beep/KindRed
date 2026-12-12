import type { NextFunction, Request, Response } from "express";
import donorRequestsQueryValidator from "../../validations/requests/requests/validate_donor_requests_query.js";

const checkDonorRequestsQueryMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const data = req.query;
  const result = donorRequestsQueryValidator.safeParse(data);

  if (!result.success) {
    res.status(400).json({
      message: result.error.issues[0]?.message,
    });
    return;
  }

  next();
};

export default checkDonorRequestsQueryMiddleware;