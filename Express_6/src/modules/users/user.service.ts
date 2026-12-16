import { isNamedExportBindings } from "typescript/unstable/ast";
import { pool } from "../../db";
import { IUser } from "./user.interface";
import bcrypt from "bcrypt";

//*/ 01 creating user for inserting data into database
const createUserIntoDB = async (payload: IUser) => {
  const { name, email, password, age, role } = payload;

  const hasPassword = await bcrypt.hash(password, 10);
  const result = await pool.query(
    `
            INSERT INTO users (name, email, password, age, role)
            VALUES ($1, $2, $3, $4, COALESCE($5, 'user'))
            RETURNING *
      `,
    [name, email, hasPassword, age, role],
  );
  //   console.log(result);
  delete result.rows[0].password;
  return result;
};

//* 02 get all user data for showing from a database neon database
const getAlluserFromDB = async () => {
  const result = await pool.query(`
    SELECT * FROM users    
    `);

  //fetching data without password
  const usersWithoutPassword = result.rows.map(({ password, ...user }) => user);
  return usersWithoutPassword;
};

//* 03. get single user for showing from neon database under express_6
const getSingleUserFromDB = async (id: string) => {
  const result = await pool.query(
    `
    SELECT * FROM users
    WHERE id = $1
    `,
    [id],
  );
  //fetching data without password that means deleting data in showing data
  // delete result.rows[0].password;
  return result;
};

//* 04. update user into dg under express_6
const updateUserFromDB = async (payload: any, id: string) => {
  const { name, password, age, is_active } = payload;
  const result = await pool.query(
    `
    UPDATE users
    SET
      name = COALESCE($1, name),
      password = COALESCE($2, password),
      age = COALESCE($3, age),
      is_active = COALESCE($4, is_active)
    WHERE id = $5 RETURNING * 
    `,
    [name ?? null, password ?? null, age ?? null, is_active ?? null, id],
  );
  return result;
};

//* 05 delete single user under express_6 using neon db
const deleteUserFromDB = async (payload: any, id: string) => {
  const result = await pool.query(
    `
      DELETE FROM users
      WHERE id = $1  
      `,
    [id],
  );
  return result;
};

//* Exprt to controller
export const userService = {
  createUserIntoDB,
  getAlluserFromDB,
  getSingleUserFromDB,
  updateUserFromDB,
  deleteUserFromDB,
};
