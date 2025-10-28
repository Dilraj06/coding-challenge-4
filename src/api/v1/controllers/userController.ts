import { Request, Response, NextFunction } from "express";
import { HTTP_STATUS } from "../../../constants/httpConstants";

/** Get the authenticated user's profile */
export const getUserProfile = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  try {
    const userId: string = res.locals.uid;

    if (!userId) {
      res.status(HTTP_STATUS.UNAUTHORIZED).json({ error: "User not authenticated" });
      return;
    }

    res.status(HTTP_STATUS.OK).json({
      message: `User profile for user ID: ${userId}`,
      userId,
    });
  } catch (error) {
    next(error);
  }
};

/** Delete a user (requires admin role or same user) */
export const deleteUser = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  try {
    const userId: string = req.params.id;
    const currentUserRole: string = res.locals.role;
    const currentUserId: string = res.locals.uid;

    if (!currentUserRole) {
      res.status(HTTP_STATUS.FORBIDDEN).json({ error: "User role not found" });
      return;
    }

    res.status(HTTP_STATUS.OK).json({
      message: `User ${userId} deleted by ${currentUserId}`,
      role: currentUserRole,
    });
  } catch (error) {
    next(error);
  }
};
