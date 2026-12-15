// הקובץ מיועד להכיל את הגדרות החיבור של השרת ל־MongoDB Atlas.
// בהמשך יתווספו אליו פרטי החיבור, בדיקת תקינות וטיפול בשגיאות.
import mongoose from "mongoose";
import dotenv from "dotenv";


// טעינת משתני הסביבה
dotenv.config();


// פונקציית התחברות ל-MongoDB
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);


        console.log("MongoDB connected successfully!");
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    }
};


export default connectDB;