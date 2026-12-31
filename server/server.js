// נקודת הכניסה הראשית של שרת Node.js ו-Express (Setline)

import "dotenv/config";
import http from "http";
import express from "express";
import cors from "cors";

import connectDB from "./config/db.js";
import errorHandler from "./middlewares/errorHandler.js";
import { initSocket } from "./socket/socketHandler.js";

import authRoutes from "./routes/authRoutes.js";
import exerciseRoutes from "./routes/exerciseRoutes.js";
import workoutRoutes from "./routes/workoutRoutes.js";
import workoutLogRoutes from "./routes/workoutLogRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import trainerRoutes from "./routes/trainerRoutes.js";

// --- הגדרות בסיס וכתובות מורשות ---
const PORT = process.env.PORT || 3000;

// כתובות הלקוח המורשות מתוך CLIENT_URL (מופרדות בפסיק, ללא סלאש בסוף)
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim().replace(/\/+$/, ""))
  .filter(Boolean);

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error(`Origin not allowed by CORS: ${origin}`));
  },
  credentials: true,
};

// --- אתחול אפליקציית Express ---
const app = express();

app.use(cors(corsOptions));
app.use(express.json());

// --- Routes ---
app.get("/", (req, res) => {
  res.send("Training App Server is running!");
});

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/exercises", exerciseRoutes);
app.use("/api/v1/workouts", workoutRoutes);
app.use("/api/v1/workout-logs", workoutLogRoutes);
app.use("/api/v1/chat", chatRoutes);
app.use("/api/v1/trainer", trainerRoutes);

// --- טיפול בנתיבים לא קיימים ובשגיאות ---
app.use((req, res) => {
  res.status(404).json({
    status: "fail",
    message: "הנתיב לא נמצא",
  });
});

// חייב להישאר אחרון
app.use(errorHandler);

// --- שרת HTTP ו-Socket.IO ---
const server = http.createServer(app);
initSocket(server, allowedOrigins);

// --- הפעלת השרת ---
const startServer = async () => {
  try {
    await connectDB();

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