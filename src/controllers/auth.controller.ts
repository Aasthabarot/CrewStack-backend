import { Request, Response } from "express";
import * as AuthService from "../services/auth.service";

export const register = async (req: Request, res: Response) => {
  try {
    const user = await AuthService.registerUser(req.body);

    res.status(201).json({
      message: "User registered successfully",
      user,
    });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const data = await AuthService.loginUser(email, password);

    res.status(200).json({
      message: "Login successful",
      ...data,
    });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};
