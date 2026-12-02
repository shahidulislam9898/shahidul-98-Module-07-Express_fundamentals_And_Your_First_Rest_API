import express, {
  type Application,
  Request,
  Response,
  urlencoded,
} from "express";
import cors from "cors";
import { userRouter } from "./modules/users/user.route";

const app: Application = express();

//* Builtin middleware
app.use(cors());
app.use(express.json());
app.use(express.text());
app.use(urlencoded({ extended: true }));

//* User create middleware
app.use("/api/v1/users", userRouter);

//create root route for browser
app.get("/", (req: Request, res: Response) => {
  res.send("Express server is running on browser");
});

export default app;
