import { Request, Response } from "express";
import { userService } from "./user.service";

//* create user using neon database under express_6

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

export const userController = {
  createUser,
};
