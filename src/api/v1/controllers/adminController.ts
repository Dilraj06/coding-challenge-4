import { Request, Response, NextFunction } from "express";
import { UserRecord } from "firebase-admin/auth";
import { auth } from "src/config/firebaseConfig";
import { HTTP_STATUS } from "../../../constants/httpConstants";

/** Set custom claims (e.g., role = admin) */
export const setCustomClaims = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const { uid, claims } = req.body;

  try {
    await auth.setCustomUserClaims(uid, claims);
    res.status(HTTP_STATUS.OK).json({
      message: `Custom claims set for user: ${uid}`,
      claims,
    });
  } catch (error) {
    next(error);
  }
};

/** Get user details from Firebase */
export const getUserDetails = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const { uid } = req.params;

  try {
    const user: UserRecord = await auth.getUser(uid);
    res.status(HTTP_STATUS.OK).json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};
