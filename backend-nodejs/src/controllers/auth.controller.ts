import { Request, Response } from "express";
import bcrypt from "bcrypt";
import prisma  from "../lib/prismaclient";
import { signToken } from "../utils/jwt";

export const register = async (req: Request, res: Response) => {
  const hashed = await bcrypt.hash(req.body.password, 10);

  const user = await prisma.user.create({
    data: { email: req.body.email, password: hashed }
  });

  res.json({ id: user.id });
};

export const login = async (req: Request, res: Response) => {
  const user = await prisma.user.findUnique({
    where: { email: req.body.email }
  });

  if (!user) return res.sendStatus(401);

  const valid = await bcrypt.compare(req.body.password, user.password);
  if (!valid) return res.sendStatus(401);

  const token = signToken({ userId: user.id });
  res.json({ token });
};
