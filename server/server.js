
// הקובץ מיועד להיות נקודת הכניסה הראשית של שרת Node.js ו־Express.
import connectDB from "./config/db.js";
import express from "express";
import 'dotenv/config';
import cors from "cors";

import authRoutes from './routes/authRoutes.js';
import exerciseRoutes from "./routes/exerciseRoutes.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/v1/auth', authRoutes);
app.use("/api/v1/exercises", exerciseRoutes);

// Route בסיסי
app.get("/", (req, res) => {
    res.send("Training App Server is running!");
});

const startServer = async () => {
    await connectDB();

    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

// 404 לנתיבים שלא קיימים
app.use((req, res) => {
    res.status(404).json({
        status: 'fail',
        message: 'הנתיב לא נמצא'
    });
});

startServer();
