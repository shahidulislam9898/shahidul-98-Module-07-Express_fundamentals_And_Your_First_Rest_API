import { Agent } from "http";
import { pool } from "../../db";
import { IUser } from "./user.interface";
import bcrypt from "bcrypt";

//* 01 Crate User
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

export const userService = {
  createUserIntoDB,
};
