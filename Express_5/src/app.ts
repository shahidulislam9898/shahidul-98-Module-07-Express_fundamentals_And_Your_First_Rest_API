import express, { Application } from "express";
import { userRouter } from "./modules/users/user.route";
const app: Application = express();

//Middleware: Default for showing retriving data
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

//* run all api from routes
// Middleware: User defined
app.use("/api/v1/users", userRouter);
export default app;
