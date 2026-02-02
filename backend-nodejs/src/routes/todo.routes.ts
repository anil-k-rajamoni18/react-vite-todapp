import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import {
  getTodos,
  createTodo,
  toggleTodo,
  deleteTodo
} from "../controllers/todo.controller";

export const todoRoutes = Router();

todoRoutes.use(authMiddleware);

todoRoutes.get("/", getTodos);
todoRoutes.post("/", createTodo);
todoRoutes.patch("/:id", toggleTodo);
todoRoutes.delete("/:id", deleteTodo);
