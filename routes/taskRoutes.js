import { Router } from "express";
import { createTask, deleteTask, getAllTask, updateTask } from "../controllers/TaskControllers.js";
import { auth, verifyToken } from "../config/auth.js";

const router = Router();

router.get("/allTask", auth ,getAllTask);
router.post("/createTask", verifyToken ,createTask);
router.put("/updateTask/:id", verifyToken, updateTask);
router.delete("/deleteTask/:id", auth, deleteTask);

export default router;