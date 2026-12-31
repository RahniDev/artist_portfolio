import { Request, Response, NextFunction } from "express";
import { User, IUser } from "./user.model.js";
import { errorHandler, MongoError } from "../../helpers/errorHandler.js";

interface CustomRequest extends Request {
  profile?: IUser;
}

interface AuthRequest extends Request {
  auth?: {
    _id?: string;
  };
  profile?: IUser;
}

export const loadProfileFromAuth = async (req: Request, res: Response, next: NextFunction) => {
  const authReq = req as AuthRequest;
  if (!authReq.auth?._id) return next();
  try {
    const user = await User.findById(authReq.auth._id).exec();
    if (user) authReq.profile = user;
  } catch { }
  next();
};

export const userById = async (req: CustomRequest, res: Response, next: NextFunction, id: string) => {
  try {
    const user = await User.findById(id).exec();
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    req.profile = user;
    next();
  } catch (err) {
    return res.status(400).json({ error: errorHandler(err as MongoError) });
  }
};

// Get user profile
export const read = (req: CustomRequest, res: Response) => {
  if (!req.profile) return res.status(404).json({ error: "User not found" });

  const { hashed_password, salt, ...userData } = req.profile.toObject();
  res.json(userData);
};

export const update = async (req: CustomRequest, res: Response) => {
  if (!req.profile) return res.status(404).json({ error: "User not found" });

  const { name, password } = req.body;

  if (!name) return res.status(400).json({ error: "Name is required" });
  if (password && password.length < 6) return res.status(400).json({ error: "Password must be at least 6 characters" });

  try {
    const user = req.profile;
    user.name = name;
    if (password) user.password = password;

    const updatedUser = await user.save();

    const { hashed_password, salt, ...userData } = updatedUser.toObject();
    res.json(userData);
  } catch (err) {
    res.status(400).json({ error: "User update failed" });
  }
};