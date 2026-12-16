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

//* 03. get single user using neon database  under express_6 without password
const getSingleUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await userService.getSingleUserFromDB(id as string);

    // checking if ther user is exist or not
    if (result.rowCount === 0) {
      res.status(404).json({
        success: false,
        message: "user not found under express_06",
      });
    }

    //Data fetching response status
    res.status(200).json({
      success: true,
      message: "successfully fetching single user from neon db under express_6",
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

//* 04. update user using neondb database under express_6
const updateUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await userService.updateUserFromDB(req.body, id as string);

    //checking if data is exist for updating
    if (result.rowCount === 0) {
      res.status(404).json({
        success: false,
        message: "user not found for updating under express_6",
      });
    }
    //Data updating response status
    res.status(201).json({
      successs: true,
      message: "updating data successfully under exress_6!!",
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

//* 05 delete single user from db under express_6
const deleteUser = async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await userService.deleteUserFromDB(req.body, id as string);

  //*checking response status for deleting is data exist or not
  if (result.rowCount === 0) {
    res.status(404).json({
      success: false,
      message: "user not found for deliting under express_6",
    });
  }

  //*Data fetching response status for deleting
  res.status(200).json({
    success: true,
    message: "delete user successfully under express_6",
    data: result.rows[0],
  });
  try {
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
};
//* Export to router
export const userController = {
  createUser,
  getAllUsers,
  getSingleUser,
  updateUser,
  deleteUser,
};
