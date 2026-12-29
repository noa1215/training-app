// הקובץ מיועד להיות נקודת הכניסה הראשית של שרת Node.js ו־Express.

import "dotenv/config";
import http from "http";
import express from "express";
import cors from "cors";

import connectDB from "./config/db.js";
import errorHandler from "./middlewares/errorHandler.js";

import authRoutes from "./routes/authRoutes.js";
import exerciseRoutes from "./routes/exerciseRoutes.js";
import workoutLogRoutes from "./routes/workoutLogRoutes.js";
import workoutRoutes from "./routes/workoutRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import trainerRoutes from "./routes/trainerRoutes.js";

import { initSocket } from "./socket/socketHandler.js";

const app = express();

// כתובות הלקוח המורשות, בנוסף לכתובות אופציונליות מתוך CLIENT_URL
const allowedOrigins = [...new Set([
  "http://localhost:5173",
  "https://training-app-64qq.netlify.app",
  ...(process.env.CLIENT_URL || "")
    .split(",")
    .map((origin) => origin.trim().replace(/\/+$/, ""))
    .filter(Boolean),
])];

// Middleware
app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

// Routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/exercises", exerciseRoutes);
app.use("/api/v1/workouts", workoutRoutes);
app.use("/api/v1/workout-logs", workoutLogRoutes);
app.use("/api/v1/chat", chatRoutes);
app.use("/api/v1/trainer", trainerRoutes);

// בדיקת תקינות השרת
app.get("/", (req, res) => {
  res.send("Training App Server is running!");
});

// נתיב שלא נמצא
app.use((req, res) => {
  res.status(404).json({
    status: "fail",
    message: "הנתיב לא נמצא",
  });
});

// טיפול בשגיאות - חייב להישאר אחרון
app.use(errorHandler);

// יצירת שרת HTTP עבור Express ו-Socket.IO
const server = http.createServer(app);

// אתחול Socket.IO (מקבל את אותן כתובות מורשות)
initSocket(server, allowedOrigins);

// הפעלת השרת
const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 3000;

    server.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
      console.log(`Allowed origins: ${allowedOrigins.join(", ")}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();