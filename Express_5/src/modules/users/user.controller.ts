import { Request, Response } from "express";
import { userService } from "./user.service";

//* 01. create user under express_5
const createUser = async (req: Request, res: Response) => {
  try {
    const result = await userService.createUserIntoDB(req.body);
    res.status(200).json({
      success: true,
      message: "user created successfully_express_5!!",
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

//* 02. get all user from db
const getAllUsers = async (req: Request, res: Response) => {
  try {
    const result = await userService.getAllUserFromDB();
    res.status(200).json({
      success: true,
      message: "user retrived successfully: express_5 !!",
      data: result.rows,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
};

//* 03 get single user
const getSingleUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await userService.getSingleUserFromDB(id as string);

    // check if the user is exist
    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "user not found",
      });
    }
    //Data fetching response status
    return res.status(200).json({
      success: true,
      message: "user retrived successfylly express_5 !!",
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

//* 04 update user
const updateUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await userService.updateUserFromDB(req.body, id as string);
    if (result.rowCount === 0) {
      res.status(404).json({
        success: false,
        message: "User Not found",
      });
    }
    res.status(201).json({
      success: true,
      message: "User Updated Successfully !!",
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

//* 05 delete user
const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await userService.deleteUserFromDB(req.body, id as string);

    // console.log(result);
    if (result.rowCount === 0) {
      res.status(404).json({
        success: false,
        message: "User Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User delete successfully!!",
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

//* export all user controller to routes
export const userController = {
  createUser,
  getAllUsers,
  getSingleUser,
  updateUser,
  deleteUser,
};
