import { pool } from "../../db";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
// import jwt from "jsonwebtoken";

const loginUserIntoDB = async (payload: {
  email: string;
  password: string;
}) => {
  // 01. check if the user exist
  // 02. check if the pssword match
  // 03. check the user status
  // 04. if pass all then generate token

  const { email, password } = payload;

  // 01. check if the user exist:
  const user = await pool.query(
    `
      SELECT * FROM users WHERE email = $1  
      `,
    [email],
  );
  if (user.rowCount === 0) {
    throw new Error("Invalid Credentials!! for email !! under express_5!!");
  }
  //   console.log(user.rows[0]);

  // 02. check if the pssword match
  const matchPassword = await bcrypt.compare(password, user.rows[0].password);
  if (!matchPassword) {
    throw new Error("Invnalid Credentials!! for password !! under express_5!!");
  }

  // 03. check the user status
  if (!user.rows[0].is_active) {
    throw new Error("Access denied !! for status !! under express_5!!!");
  }

  // 04. if pass all then generate token
  const jwtPayload = {
    id: user.rows[0].id,
    name: user.rows[0].name,
    email: user.rows[0].email,
  };
  const accessToken = jwt.sign(jwtPayload, "asdfg", { expiresIn: "1d" });

  delete user.rows[0].password;
  return { accessToken, user: user.rows[0] };
};

export const authService = {
  loginUserIntoDB,
};
