import { pool } from "../../db";
import { ICreateUser } from "./user.interface";
import bcrypt from "bcrypt";

//* 01 Create User
const createUser = async (payLoad: ICreateUser) => {
  // destrictring the data through payLoad
  const { name, email, password, age } = payLoad;

  // bcrypt password installing bcrypt
  const hash_password = await bcrypt.hash(password, 10);

  // Database query for creating/Inserting data into database
  const result = await pool.query(
    `
      INSERT INTO users (name, email, password, age)
      VALUES($1, $2, $3, $4)
      RETURNING id, name, email, age, roll, is_active, created_at, updated_at
    `,
    [name ?? null, email ?? null, hash_password, age ?? null],
  );
  return result.rows[0];
};

//* 02. Get All user
const getAllUsers = async () => {
  const result = await pool.query(`SELECT * FROM users`);
  return result.rows;
};

//* 03. Get Single User
const getSingleUser = async (id: string) => {
  const result = await pool.query(
    `
    SELECT * FROM users
    WHERE id = $1    
    `,
    [id],
  );
  return result;
};

//* 04. Update Single User

export const userModel = {
  createUser,
  getAllUsers,
  getSingleUser,
};
