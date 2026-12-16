import { Request, Response } from "express";
import { profileService } from "./profile.service";

//* 01. Create profile from
const createProfile = async (req: Request, res: Response) => {
  try {
    const result = await profileService.createProfileIntoDB(req.body);
    res.status(200).json({
      success: true,
      message: "profile created successfylly under express_6!!",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      sussess: false,
      message: error?.message,
      error: error,
    });
  }
};

//* Export to profile route for creating route under express_6
export const profileController = {
  createProfile,
};
