import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import { registerUserService, loginUserService } from "../services/auth.service.js";

const JWT_SECRET =
  process.env.JWT_SECRET || "fitforge_jwt_super_secure_production_secret_key_32";

export const registerUser = async (req: Request, res: Response) => {
  try {
    const user = await registerUserService(req.body);
    const token = jwt.sign(
      { userId: (user as any)._id, role: (user as any).role || "user" },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(200).json({
      success: true,
      message: "Registration successful",
      data: {
        user,
        accessToken: token,
        token
      }
    });
  } catch (error: any) {
    const status = error.statusCode || 400;
    res.status(status).json({
      success: false,
      message: error.message || "Registration failed"
    });
  }
};

export const loginUser = async (req: Request, res: Response) => {
  try {
    const result = await loginUserService(req.body.email, req.body.password);
    const accessToken = result.token;

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        user: result.user,
        accessToken,
        token: accessToken
      }
    });
  } catch (error: any) {
    const status = error.statusCode || 401;
    res.status(status).json({
      success: false,
      message: error.message || "Invalid email or password"
    });
  }
};

export const refreshUser = async (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;
  const token =
    (authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null) ||
    (req as any).cookies?.token ||
    req.headers["x-access-token"];

  if (!token) {
    return res.status(204).end();
  }

  try {
    const decoded = jwt.verify(token as string, JWT_SECRET) as any;
    const user = await User.findById(decoded.userId).select("-password");
    if (!user) {
      return res.status(204).end();
    }

    return res.status(200).json({
      success: true,
      data: {
        user,
        accessToken: token,
        token
      }
    });
  } catch {
    return res.status(204).end();
  }
};

export const logoutUser = async (_req: Request, res: Response) => {
  res.clearCookie("token");
  res.status(200).json({
    success: true,
    message: "Logged out successfully"
  });
};

export const getProfile = (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    data: req.user
  });
};
