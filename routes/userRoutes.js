import { Router } from "express";
import { getMe, login, register } from "../controllers/userControllers.js";

const router = Router();
router.post("/signup", register);
router.post("/login", login)
router.get("/me", getMe);

export default router;