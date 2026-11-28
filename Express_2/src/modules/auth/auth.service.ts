import bcrypt from "bcryptjs";
import { pool } from "../../db";
import { userController } from "../users/user.controller";
import jwt from "jsonwebtoken";
import { access } from "fs";

const loginUserIntoDB = async (payLoad: {
  email: string;
  password: string;
}) => {
  // check if the user is exist
  // check if the password is matched
  // check the user status (active or inactive)
  // If pass all the above condition, now generate token

  //* 1. Extract email and password
  const { email, password } = payLoad;

  //* 2. Check whether the user exists
  const user = await pool.query(
    `
      SELECT * FROM users WHERE email = $1
      `,
    [email],
  );
  //   console.log(user.rows[0]);
  if (user.rowCount === 0) {
    throw new Error("Invalid Credential!!: User Name ");
  }
  //* 3. Check password
  const matchPassword = await bcrypt.compare(password, user.rows[0].password);
  if (!matchPassword) {
    throw new Error("Invalid Credentials: Password !!");
  }

  //* 4. Check user status
  if (!user.rows[0].is_active) {
    throw new Error("Access Denied: Status Check");
  }
  //* 5. Return user information
  const jwtPayload = {
    id: user.rows[0].id,
    name: user.rows[0].name,
    email: user.rows[0].email,
  };
  const accessToken = jwt.sign(jwtPayload, "asdfg", { expiresIn: "1d" });
  return { accessToken, user: user.rows[0] };
};

export const authService = {
  loginUserIntoDB,
};
