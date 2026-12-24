// הקובץ מיועד לתאר תוכנית אימון ואת רשימת התרגילים המשויכת אליה.
// בהמשך יוגדרו בו קשרי המשתמשים והתרגילים וכללי תקינות לאימון.
import mongoose from "mongoose";
// 1. סכמת משנה (Subdocument) לתרגיל המוטמע בתוך אימון

const workoutExerciseSubSchema = new mongoose.Schema({
  // המזהה המקורי של התרגיל מ-GymFit API
  externalId: {
    type: String,
    required: [true, 'מזהה תרגיל הוא שדה חובה']
  },

  // פרטי התרגיל
  name: {
    type: String,
    required: [true, 'שם התרגיל הוא שדה חובה']
  },

  bodyPart: String,
  equipment: String,
  category: String,
  difficulty: String,

  primaryGroups: {
    type: [String],
    default: []
  },

  // נתוני האימון שהמשתמשת מגדירה
  targetSets: {
    type: Number,
    required: true,
    default: 3,
    min: [1, 'כמות הסטים חייבת להיות לפחות 1']
  },

  targetReps: {
    type: Number,
    required: true,
    default: 10,
    min: [1, 'כמות החזרות חייבת להיות לפחות 1']
  },

  targetWeight: {
    type: Number,
    default: 0,
    min: [0, 'משקל אינו יכול להיות שלילי']
  },

  orderIndex: {
    type: Number,
    required: true
  }

}, { _id: true });

// 2. הסכמה הראשית של תוכנית אימון (Workout)
const workoutSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'מזהה משתמשת הוא שדה חובה'],
    index: true
  },
  title: {
    type: String,
    required: [true, 'שם האימון הוא שדה חובה'],
    trim: true,
    maxlength: [60, 'שם האימון לא יכול לעבור 60 תווים']
  },
  isCurrent: {
    type: Boolean,
    default: false
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  exercises: {
    type: [workoutExerciseSubSchema],
    validate: [
      {
        validator: function(arr) {
          return arr.length <= 8; // אכיפת מגבלת מקסימום 8 תרגילים באימון
        },
        message: 'אימון אינו יכול להכיל יותר מ-8 תרגילים'
      },
      {
        validator: function(arr) {
          return arr.length > 0; // אכיפת תרגיל אחד לפחות
        },
        message: 'אימון חייב להכיל לפחות תרגיל אחד'
      }
    ]
  }
}, { 
  timestamps: true 
});

// 3. אינדקס מורכב לשליפה מהירה של האימון הנוכחי של משתמשת
workoutSchema.index({ userId: 1, isCurrent: 1 });

// 4. Mongoose Pre-Save Hook: איפוס isCurrent באימונים מקבילים של אותה משתמשת
workoutSchema.pre('save', async function() {
  // הורצה רק אם השדה isCurrent שונה והוא מוגדר כעת כ-true
  if (this.isModified('isCurrent') && this.isCurrent) {
    await this.constructor.updateMany(
      { 
        userId: this.userId, 
        _id: { $ne: this._id } // עדכון כל האימונים של המשתמשת למעט האימון הנוכחי
      },
      { 
        $set: { isCurrent: false } 
      }
    );
  }
 
});

const Workout = mongoose.model("Workout", workoutSchema);

export default Workout;

