import express from "express";
import dotenv from "dotenv";
import { initializeDatabase } from "./data-source";
import taskRoutes from "./routes/task.route";
import { errorHandler } from "./middleware/errorHandler";
import { AppError } from "./utils/AppError";

dotenv.config();

const app = express();
app.use(express.json());

// Routes
app.use("/api/v1/tasks", taskRoutes);

// Handle undefined routes
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.originalUrl}`,
  });
});

// Error middleware
app.use(errorHandler);

// Initialize database before starting server
const PORT = process.env.PORT || 3000;

initializeDatabase().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
