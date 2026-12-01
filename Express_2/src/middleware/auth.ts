import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../config";
import { pool } from "../db";
import { userService } from "../modules/users/user.service";
import { DefaultDeserializer } from "node:v8";

const auth = (...roles: any) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    console.log(roles);
    // console.log("This is protected route");
    // console.log(req.headers.authorization);

    //1-> check if the toke is exist
    //2-> Verify token
    //3-> check the user exist
    //4-> is the user status active

    const token = req.headers.authorization;
    if (!token) {
      res.status(401).json({
        success: false,
        message: "Unauthorized Access !!",
        // data: "",
      });
    }

    const decode = jwt.verify(token as string, config.jwt_secret) as JwtPayload;
    console.log(decode);

    const user = await pool.query(
      `
    SELECT * FROM users WHERE email =$1
    `,
      [decode.email],
    );
    // console.log(user.rows);
    if (user.rowCount === 0) {
      res.status(404).json({
        success: false,
        message: "user not found!!",
      });
    }

    if (!user.rows[0].is_active) {
      res.status(403).json({
        success: false,
        message: "forbidden!!",
      });
    }

    //roles = ["admin", "agent", "user"]
    // user.role = "admin"

    // if (roles.length && !roles.includes(user.rows[0].role)) {
    //   res.status(401).json({
    //     success: false,
    //     message: "Unauthorized access!!!",
    //   });
    // }

    req.user = decode;
    // console.log(req);

    next();
  };
};

export default auth;
