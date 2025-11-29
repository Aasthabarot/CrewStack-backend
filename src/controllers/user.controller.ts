import { Request, Response } from "express";
import User from "../models/user.model";
import { AuthRequest } from "../middlewares/auth.middleware";

export const getProfile = async (req: AuthRequest, res: Response) => {
  try {
    const user = await User.findById(req.user?.id).select("-password");

    res.status(200).json({
      message: "User profile fetched",
      user,
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
