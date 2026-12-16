// הקובץ מיועד להיות נקודת הכניסה הראשית של שרת Node.js ו־Express.
// בהמשך יחוברו בו מסד הנתונים, נתיבי ה־API, טיפול בשגיאות ו־Socket.IO.
import connectDB from "./config/db.js";
import express from "express";
//טעינת משתני הסביבה
import 'dotenv/config';
//CORS הוא מנגנון אבטחה של דפדפנים שמגדיר לאילו מקורות מותר לבצע בקשות לשרת.
import cors from "cors";

import errorHandler from "./middlewares/errorHandler.js";
import validateRequest from "./middlewares/validateRequest.js";

import authRoutes from './routes/authRoutes.js';
import exerciseRoutes from "./routes/exerciseRoutes.js";
import workoutLogRoutes from "./routes/workoutLogRoutes.js";

// יצירת אפליקציית Express
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/v1/auth', authRoutes);
app.use("/api/v1/exercises", exerciseRoutes);
app.use("/api/v1/workout-logs", workoutLogRoutes);

// Route בסיסי
app.get("/", (req, res) => {
    res.send("Training App Server is running!");
});

// 404 לנתיבים שלא קיימים
app.use((req, res) => {
    res.status(404).json({ status: 'fail', message: 'הנתיב לא נמצא' });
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