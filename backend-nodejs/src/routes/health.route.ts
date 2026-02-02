import { Router } from "express";
import { helloWorld } from "../controllers/health.controller";

export const healthRouter = Router();

healthRouter.get("/", helloWorld);
