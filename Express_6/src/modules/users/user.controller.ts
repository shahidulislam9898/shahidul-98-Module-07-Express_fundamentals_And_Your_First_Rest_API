import { Request, Response } from "express";
import { userService } from "./user.service";

//* 01 create user using neon database under express_6

const createUser = async (req: Request, res: Response) => {
  try {
    const result = await userService.createUserIntoDB(req.body);
    res.status(200).json({
      success: true,
      message: "user create successfully under express_6",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
};

//* 02 get all user using neon database under express_6 without password
const getAllUsers = async (req: Request, res: Response) => {
  try {
    const result = await userService.getAlluserFromDB();
    res.status(200).json({
      success: true,
      message: "retrive all user from db under express_6!!!",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
};

export const userController = {
  createUser,
  getAllUsers,
};
