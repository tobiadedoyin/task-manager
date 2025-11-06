import { Router } from "express";
import {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  toggleCompleted,
} from "../controllers/task.controller";

const router = Router();

router.get("/:id", getTaskById);
router.get("/", getAllTasks);
router.post("/", createTask);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);
router.patch("/:id/completed", toggleCompleted);

export default router;
