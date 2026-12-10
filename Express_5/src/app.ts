import express, { Application } from "express";
import { userRouter } from "./modules/users/user.route";
import { Response, Request } from "express";
import { profileRoute } from "./modules/profile/profile.route";
const app: Application = express();

//Middleware: Default for showing retriving data
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

//* run all api from routes
// Middleware: User defined
app.use("/api/v1/users", userRouter);
app.use("/api/v1/profile", profileRoute);

export default app;

app.get("/", async (req: Request, res: Response) => {
  res.send("Hello from Express default browser");
});
