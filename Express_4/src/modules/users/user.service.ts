import { ICreateUser, IUpadeUser } from "./user.interface";
import { userModel } from "./user.model";

//* 01 Create user into db/database
const createUserIntoDB = async (payLoad: ICreateUser) => {
  if (!payLoad.name || !payLoad.email || !payLoad.password) {
    throw Error("name, email and password are required!!");
  }

  if (payLoad.age !== undefined && payLoad.age < 0) {
    throw Error("Age cannot be negative or empty!!");
  }

  return await userModel.createUser(payLoad);
};

//* 02 Get All users
const getAllUsersFromDB = async () => {
  return await userModel.getAllUsers();
};

//* 03 Get Single Users
const getSingleUserFromDB = async (id: string) => {
  return await userModel.getSingleUser(id as string);
};

//* 04. Update User

export const userService = {
  createUserIntoDB,
  getAllUsersFromDB,
  getSingleUserFromDB,
};
