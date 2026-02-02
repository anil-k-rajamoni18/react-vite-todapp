import { Request, Response } from "express";

export const helloWorld = (_req: Request, res: Response) => {
  res.status(200).json({
    message: "Hello World 👋",
    status: "UP"
  });
};
