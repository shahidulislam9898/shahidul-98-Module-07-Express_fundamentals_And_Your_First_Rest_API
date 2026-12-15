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

//* 03. get single user for showing from neor database under express_6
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

export const userService = {
  createUserIntoDB,
  getAlluserFromDB,
  getSingleUserFromDB,
};
