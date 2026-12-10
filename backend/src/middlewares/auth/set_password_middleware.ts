import type { NextFunction, Request, Response } from "express";
import setPasswordValidator, {
  type setPasswordDto,
} from "../../validations/requests/auth/validate_set_password.js";

const setPasswordMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const data: setPasswordDto = req.body;
  const result = setPasswordValidator.safeParse(data);

  if (!result.success) {
    res.status(400).json({
      message: result.error.issues[0]?.message,
    });
    return;
  }

  next();
};

export default setPasswordMiddleware;
