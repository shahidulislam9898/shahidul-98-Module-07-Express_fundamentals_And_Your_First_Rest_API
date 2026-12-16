import { runInNewContext } from "node:vm";
import { pool } from "../../db";
import { IUser } from "./user.interface";
import bcrypt from "bcrypt";

//* 01 crate user for inserteing data into database
const createUserIntoDB = async (payLoad: IUser) => {
  const { name, email, password, age, role } = payLoad;
  const hash_password = await bcrypt.hash(password, 10);

  const result = await pool.query(
    `
      INSERT INTO users (name, email, password, age, role)
      VALUES($1,$2,$3,$4,COALESCE($5, 'user')) 
      RETURNING *
    `,
    [name, email, hash_password, age, role],
  );
  // console.log(result);
  delete result.rows[0].password;
  return result;
};

//* 02. get all users from db
const getAllUserFromDB = async () => {
  const result = await pool.query(`SELECT * FROM users`);
  // delete result.rows[0].password;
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
  // delete result.rows[0].password;
  return result;
};

//* 04. update user into db
const updateUserFromDB = async (payLoad: any, id: string) => {
  const { name, password, age, is_active } = payLoad;
  const result = await pool.query(
    `
    UPDATE users
    SET
      name= COALESCE ($1, name),
      password = COALESCE ($2, password),
      age = COALESCE ($3, age),
      is_active = COALESCE ($4, is_active)

    WHERE ID = $5  RETURNING *
    `,
    [name ?? null, password ?? null, age ?? null, is_active ?? null, id],
  );
  return result;
};

//* delete user
const deleteUserFromDB = async (payLoad: any, id: string) => {
  const result = await pool.query(
    `
    DELETE FROM users 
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
  updateUserFromDB,
  deleteUserFromDB,
};
