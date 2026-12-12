import express, { Application, NextFunction } from "express";
import { userRouter } from "./modules/users/user.route";
import { Response, Request } from "express";
import { profileRoute } from "./modules/profile/profile.route";
import { authRoute } from "./modules/auth/auth.route";
import { url } from "inspector";
const app: Application = express();

//Middleware: Default for showing retriving data
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

app.use((req: Request, res: Response, next: NextFunction) => {
  console.log("Method -> URL -> Time: ", req.method, req, url, Date.now());
  next();
});

//* run all api from routes
// Middleware: User defined
app.use("/api/v1/users", userRouter);
app.use("/api/v1/profile", profileRoute);
app.use("/api/v1/auth", authRoute);

export default app;

app.get("/", async (req: Request, res: Response) => {
  res.send("Hello from Express default browser");
});
