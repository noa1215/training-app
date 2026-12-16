// הקובץ מיועד להיות נקודת הכניסה הראשית של שרת Node.js ו־Express.
// בהמשך יחוברו בו מסד הנתונים, נתיבי ה־API, טיפול בשגיאות ו־Socket.IO.
import connectDB from "./config/db.js";
import express from "express";
//טעינת משתני הסביבה
import 'dotenv/config';
//CORS הוא מנגנון אבטחה של דפדפנים שמגדיר לאילו מקורות מותר לבצע בקשות לשרת.
import cors from "cors";
import authRoutes from './routes/authRoutes.js';
import exerciseRoutes from "./routes/exerciseRoutes.js";

// טעינת משתני סביבה
dotenv.config();

// יצירת אפליקציית Express
const app = express();

// Route 
app.use('/api/v1/auth', authRoutes);


// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/v1/exercises", exerciseRoutes);

// Route בסיסי
app.get("/", (req, res) => {
    res.send("Training App Server is running!");
});
const startServer = async () => {
    await connectDB();

// 404 לנתיבים שלא קיימים
app.use((req, res) => {
  res.status(404).json({ status: 'fail', message: 'הנתיב לא נמצא' });
});

    const PORT = process.env.PORT || 3000;


    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};


startServer();