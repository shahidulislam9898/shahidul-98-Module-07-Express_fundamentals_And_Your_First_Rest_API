import { Router } from "express";
import { profileController } from "./profile.controller";

const router = Router();

//* import from controller and export to app.ts
router.post("/", profileController.createProfile);

export const profileRouter = router;
