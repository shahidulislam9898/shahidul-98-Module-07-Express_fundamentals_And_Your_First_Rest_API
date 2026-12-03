import { Agent } from "http";
import { pool } from "../../db";
import { IUser } from "./user.interface";
import bcrypt from "bcrypt";

//* 01 crate user
const createUserIntoDB = async (payLoad: IUser) => {
  const { name, email, password, age, role } = payLoad;
  const hash_password = await bcrypt.hash(password, 10);

  const result = await pool.query(
    `
      INSERT INTO users (name, email, password, age, role)
      VALUES($1,$2,$3,$4,COALESCE($5, 'user')) 
      RETURNING id, name, email, age, role, is_active, create_at, updated_at
    `,
    [name, email, hash_password, age, role],
  );
  // console.log(result);
  return result;
};

//* 02. get all users from db
const getAllUserFromDB = async () => {
  const result = await pool.query(`SELECT * FROM users`);
  return result;
};

//* 03. get single user from db
const getSingleUserFromDB = async (id: string) => {
  const result = await pool.query(
    `
      SELECT * FROM users
      WHERE id = $1
     `,
    [id],
  );
  return result;
};
//* export all user service to controller
export const userService = {
  createUserIntoDB,
  getAllUserFromDB,
  getSingleUserFromDB,
};
