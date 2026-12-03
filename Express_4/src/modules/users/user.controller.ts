import { Request, response, Response } from "express";
import { userService } from "./user.service";
import { request } from "http";

//* 01 create User
const createUser = async (req: Request, res: Response) => {
  try {
    const result = await userService.createUserIntoDB(req.body);

    return res.status(200).json({
      success: true,
      message: "User Create Susscessfully_Express_4!!",
      data: result,
    });
    console.log(result);
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
};

//* 02. get All Users

const getAllUsers = async (req: Request, res: Response) => {
  try {
    const result = await userService.getAllUsersFromDB();

    return res.status(200).json({
      success: true,
      message: "All User retrived Successfully_Express_04!!!",
      data: result,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
};

//* 03 Get single users from DB
const getSingleUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await userService.getSingleUserFromDB(id as string);

    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: `user no: ${id} is not found in express_4!!`,
      });
    }
    // console.log(result);
    return res.status(200).json({
      success: true,
      message: "Single user retrived successfully_express_4!!",
      data: result.rows[0],
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
};

//* Update user

export const userController = {
  createUser,
  getAllUsers,
  getSingleUser,
};
