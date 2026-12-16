import express, { Application } from "express";
import { userRouter } from "./modules/users/user.route";
import { profileRouter } from "./modules/profile/profile.route";
const app: Application = express();

//Middleware: Default for showing data in the following format in postman
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

//* run all api comes from src>modules>users/profile/auth>router.ts
//now listening with middleware (user defined meddleware)
app.use("/api/v1/users", userRouter);
app.use("/api/v1/profile", profileRouter);

export default app;
