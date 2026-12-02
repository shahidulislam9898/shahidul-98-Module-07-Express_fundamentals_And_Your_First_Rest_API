import { pool } from "../../db";
import { ICreateUser } from "./user.interface";

//* Create User
const create_user = async (payLoad: ICreateUser) => {
  const { name, email, age, password } = payLoad;

  const result = await pool.query(`
      
      
      
      `);
};
