import type { NextFunction, Request, Response } from "express";
import loginValidator, {
  type loginDto,
} from "../../validations/requests/auth/validate_login.js";

const loginMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const data: loginDto = req.body;
  const result = loginValidator.safeParse(data);

  if (!result.success) {
    res.status(400).json({
      message: result.error.issues[0]?.message,
    });
    return;
  }

  next();
};

export default loginMiddleware;
