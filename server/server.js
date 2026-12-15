// הקובץ מיועד להיות נקודת הכניסה הראשית של שרת Node.js ו־Express.
// בהמשך יחוברו בו מסד הנתונים, נתיבי ה־API, טיפול בשגיאות ו־Socket.IO.

import express from "express";
import dotenv from "dotenv";
import cors from "cors";

// טעינת משתני סביבה
dotenv.config();

// יצירת אפליקציית Express
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Route בסיסי
app.get("/", (req, res) => {
    res.send("Training App Server is running!");
});

// הגדרת PORT
const PORT = process.env.PORT || 3000;

// הפעלת השרת
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
