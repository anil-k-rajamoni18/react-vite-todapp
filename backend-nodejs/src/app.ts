import express from "express";
import cors from "cors";
import helmet from "helmet";
import swaggerUi from 'swagger-ui-express';

import { healthRouter } from "./routes/health.route";
import { authRoutes } from "./routes/auth.routes";
import { todoRoutes } from "./routes/todo.routes";
import { swaggerSpec } from "./config/swagger";


export const app = express();

// Middleware
app.use(helmet()); // Security headers
app.use(cors()); // Enable CORS
app.use(express.json()); // Parse JSON bodies

// Routes
app.use("/api/health", healthRouter);
app.use("/api/auth", authRoutes);
app.use("/api/todos", todoRoutes);

app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Global fallback
app.use((_, res) => {
  res.status(404).json({ message: "Route not found" });
});
