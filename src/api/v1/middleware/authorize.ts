import { Request, Response, NextFunction } from "express";
import { HTTP_STATUS } from "../../../constants/httpConstants";

export const authorize = (roles: string[], allowSameUser = false) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const userRole = res.locals.role;
    const userId = res.locals.uid;
    const targetUserId = req.params.id;

    if (allowSameUser && userId === targetUserId) {
      return next();
    }

    if (roles.includes(userRole)) {
      return next();
    }

    return res
      .status(HTTP_STATUS.FORBIDDEN)
      .json({ error: "Forbidden: insufficient permissions" });
  };
};
