import { AppDataSource } from "../data-source";
import { Task } from "../entities/Task";
import { AppError } from "../utils/AppError";
import { isValidUUID } from "../utils/validateUUID";

const taskRepo = AppDataSource.getRepository(Task);

export const findAllTasks = async (): Promise<Task[]> => {
  return taskRepo.find();
};

export const createNewTask = async (title: string, status?: string): Promise<Task> => {
 if (!title) throw new AppError("Title is required", 400);
  const newTask = taskRepo.create({ title });
  return taskRepo.save(newTask);
};

export const findTaskById = async (id: string): Promise<Task | null> => {
  if (!isValidUUID(id)) {
      throw new AppError("Invalid task ID format", 400);
    }
  const task = await taskRepo.findOneBy({ id });
  if (!task) throw new AppError("Task not found", 404);

  return task;
};

export const updateExistingTask = async (id: string, title: string): Promise<Task> => {
  if (!isValidUUID(id)) {
      throw new AppError("Invalid task ID format", 400);
    }
  const task = await taskRepo.findOneBy({ id });
  
  if (!task) throw new AppError("task not found", 404);

  task.title = title ?? task.title;
  return taskRepo.save(task);
};

export const deleteTaskById = async (id: string): Promise<boolean> => {

  if (!isValidUUID(id)) {
      throw new AppError("Invalid task ID format", 400);
    }

  const task = await taskRepo.findOneBy({ id });
  if (!task) throw new AppError("task not found", 404);

  const result = await taskRepo.delete(id);
  return (result.affected ?? 0) > 0;
};

export const toggleTaskCompleted = async (id: string): Promise<Task> => {
  const task = await taskRepo.findOneBy({ id });
  
  if (!task) throw new AppError("task not found", 404);

  task.completed = !task.completed;
  return taskRepo.save(task);
};
