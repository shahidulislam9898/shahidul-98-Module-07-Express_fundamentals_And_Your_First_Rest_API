import type { NextFunction, Request, Response } from "express";

const auth = (req: Request, res: Response, next: NextFunction) => {
  // console.log("This is protected route");
  // console.log(req.headers.authorization);
  //1-> check if the toke is exist
  const token = req.headers.authorization;
  if (!token) {
    res.status(401).json({
      success: false,
      message: "Unauthorized Access !!",
      // data: "",
    });
  }

  next();
};

export default auth;
