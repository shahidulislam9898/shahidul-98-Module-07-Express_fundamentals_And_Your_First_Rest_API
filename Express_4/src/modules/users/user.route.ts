import { Router } from "express";
import { userController } from "./user.controller";

const router = Router();

//* 01 Create user

router.post("/", userController.createUser);
router.get("/", userController.getAllUsers);
router.get("/:id", userController.getSingleUser);

//* Export router to app.ts
export const userRouter = router;
