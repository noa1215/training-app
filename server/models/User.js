// הקובץ מיועד לתאר את מבנה המשתמשים הנשמרים במסד הנתונים.
// בהמשך יוגדרו בו פרטי חשבון, תפקיד, סיסמה מוצפנת וחותמות זמן.
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "שם מלא הוא שדה חובה"],
      trim: true,
      minlength: [2, "שם מלא חייב להכיל לפחות 2 תווים"],
      maxlength: [60, "שם מלא ארוך מדי"],
    },
    email: {
      type: String,
      required: [true, "אימייל הוא שדה חובה"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "כתובת אימייל לא תקינה"],
    },
    password: {
      type: String,
      required: [true, "סיסמה היא שדה חובה"],
      minlength: [8, "הסיסמה חייבת להכיל לפחות 8 תווים"],
      //אל תחזיר את שדה הסיסמה
      select: false,
    },
    role: {
      type: String,
      enum: {
        values: ["trainee", "trainer"],
        message: "תפקיד לא חוקי",
      },
      default: "trainee",
    },
    workoutPlan: {
      title: { type: String, trim: true, maxlength: [100, "הכותרת ארוכה מדי"] },
      description: {
        type: String,
        trim: true,
        maxlength: [1000, "התיאור ארוך מדי"],
      },
      updatedAt: { type: Date },
    },
  },

  { timestamps: true },
);

// אינדקסים
userSchema.index({ role: 1 });
userSchema.index({ fullName: "text" });

// הצפנת סיסמה לפני שמירה (אפשר גם לדחות ל-SET-202)
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = function (candidate) {
  return bcrypt.compare(candidate, this.password);
};

const User = mongoose.model("User", userSchema);

export default User;
