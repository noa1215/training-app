// הקובץ מיועד להיות נקודת הכניסה הראשית של שרת Node.js ו־Express.
// בהמשך יחוברו בו מסד הנתונים, נתיבי ה־API, טיפול בשגיאות ו־Socket.IO.
import connectDB from "./config/db.js";
import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import errorHandler from "./middlewares/errorHandler.js";
import validateRequest from "./middlewares/validateRequest.js";

import exerciseRoutes from "./routes/exerciseRoutes.js";
import workoutLogRoutes from "./routes/workoutLogRoutes.js";

// טעינת משתני סביבה
dotenv.config();

// יצירת אפליקציית Express
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/v1/exercises", exerciseRoutes);
app.use("/api/v1/workout-logs", workoutLogRoutes);

// Route בסיסי
app.get("/", (req, res) => {
    res.send("Training App Server is running!");
});

// IMPORTANT: This error handler must always be placed AFTER all route definitions,
// so it can catch errors from every route. Keep it as the last middleware in server.js.
app.use(errorHandler);

const startServer = async () => {
    await connectDB();


    const PORT = process.env.PORT || 3000;


    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};


startServer();