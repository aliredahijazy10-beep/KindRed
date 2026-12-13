import type { NextFunction, Request, Response } from "express";
import adminRequestsQueryValidator from "../../validations/requests/requests/validate_admin_requests_query.js";

const checkAdminRequestsQueryMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const data = req.query;
  const result = adminRequestsQueryValidator.safeParse(data);

  if (!result.success) {
    res.status(400).json({
      message: result.error.issues[0]?.message,
    });
    return;
  }

  next();
};

export default checkAdminRequestsQueryMiddleware;
