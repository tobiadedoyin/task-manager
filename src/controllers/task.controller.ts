import { Request, Response, NextFunction } from "express";
import * as taskService from "../services/task.service";
import { AppError } from "../utils/AppError";

export const getAllTasks = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const tasks = await taskService.findAllTasks();
    res.json({ success: true, data: tasks });
  } catch (error) {
    next(error);
  }
};

export const getTaskById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const task = await taskService.findTaskById(id);

    res.json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
};

export const createTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { title } = req.body;

    const savedTask = await taskService.createNewTask(title);

    res.status(201).json({ success: true, data: savedTask });
  } catch (error) {
    next(error);
  }
};

export const updateTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { title } = req.body;

    const updatedTask = await taskService.updateExistingTask(id, title);
      res.json({ success: true, data: updatedTask });
  } catch (error) {
    next(error);
  }
};

export const deleteTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const deleted = await taskService.deleteTaskById(id);

    res.json({ success: true, message: "Task deleted successfully" });
  } catch (error) {
    next(error);
  }
};

export const toggleCompleted = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    try {
      const updated = await taskService.toggleTaskCompleted(id);
      res.json({ success: true, data: updated });
    } catch (err: any) {
      if (err?.message === "NOT_FOUND") throw new AppError("Task not found", 404);
      throw err;
    }
  } catch (error) {
    next(error);
  }
};
