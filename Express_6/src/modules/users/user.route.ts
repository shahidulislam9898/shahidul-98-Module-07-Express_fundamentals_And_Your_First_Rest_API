import { Router } from "express";
import { userController } from "./user.controller";

const router = Router();

//*  export all api to app.ts
router.post("/", userController.createUser);
router.get("/", userController.getAllUsers);
router.get("/:id", userController.getSingleUser);
router.put("/:id", userController.updateUser);

export const userRouter = router;
