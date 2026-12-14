import { Router } from "express";
import { userController } from "./user.controller";

const router = Router();

//*  export all api to app.ts
router.post("/", userController.createUser);

export const userRouter = router;
