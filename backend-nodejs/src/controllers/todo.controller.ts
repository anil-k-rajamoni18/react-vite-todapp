import { Request, Response } from "express";
import prisma  from "../lib/prismaclient";

export const getTodos = async (req: Request, res: Response) => {
  const userId = (req as any).user.userId;

  const todos = await prisma.todo.findMany({ where: { userId } });
  res.json(todos);
};

export const createTodo = async (req: Request, res: Response) => {
  const userId = (req as any).user.userId;

  const todo = await prisma.todo.create({
    data: {
      title: req.body.title,
      userId
    }
  });

  res.json(todo);
};

export const toggleTodo = async (req: Request, res: Response) => {
  const todo = await prisma.todo.update({
    where: { id: Number(req.params.id) },
    data: { completed: req.body.completed }
  });

  res.json(todo);
};

export const deleteTodo = async (req: Request, res: Response) => {
  await prisma.todo.delete({
    where: { id: Number(req.params.id) }
  });

  res.sendStatus(204);
};
