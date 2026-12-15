<<<<<<< HEAD
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
=======
🏋️‍♀️ אפליקציית כושר ואימונים אישיים – MERN Stack (קובץ README.md)
פרויקט גמר – תוכנית הדסים | A656 FullStack צוות פיתוח: 4 משתתפות טכנולוגיות ליבה: MongoDB, Express.js, React (Vite), Node.js, Socket.io, Docker
📋 תוכן עניינים
אודות הפרויקט
ארכיטקטורת דפים ומסכים
מפרט טכנולוגי (Tech Stack)
ארכיטקטורת נתונים (Database Schema)
מפרט API וקריאות בזמן אמת (API & WebSockets)
חלוקת עבודה בצוות (4 משתתפות)
הוראות התקנה והרצה לוקאלית
הגדרה והרצה באמצעות Docker
מתודולוגיית עבודה ו-Git Guidelines
💡 אודות הפרויקט
אפליקציית הכושר מיועדת לחבר בין מתאמנות לבין מאמנת כושר אישית בממשק דיגיטלי מתקדם. האפליקציה מאפשרת למתאמנות לנהל ולבצע תוכניות אימון, להרכיב אימונים מותאמים אישית מתוך ספריית תרגילים מובנית (תחת מגבלה קשיחה על כמות התרגילים באימון), לעקוב בזמן אמת אחר זמן האימון, המשקלים והחזרות, ולבחון את התקדמותן בהשוואה לממוצע הביצועים של כלל משתמשי האפליקציה.
בנוסף, המערכת כוללת ערוץ תקשורת ישיר בצ'אט בזמן אמת מול המאמנת, ופורטל ניהול ייעודי למאמנת לעדכון ועריכת תוכניות האימון של המתאמנות.
📱 ארכיטקטורת דפים ומסכים
האפליקציה מורכבת מ-6 מסכים מרכזיים:
1. מסך הרשמה והתחברות (/login, /register)
טופס התחברות והרשמה מאובטח עם ולידציית שדות בשרת ובלקוח.
בחירת תפקיד משתמשת בעת הרשמה (trainee / trainer).
ניהול Sessions באמצעות tokens השמורים ב-LocalStorage/Cookies.
2. דשבורד ראשי / מסך בית (/dashboard)
ווידג'ט אימון נוכחי: הצגת כרטיס מובלט של האימון המוגדר כעת כאימון הפעיל עם כפתור מהיר "התחל אימון".
גרף ממוצע ביצועים (Recharts): גרף ויזואלי המציג את ממוצע הביצועים/תדירות האימונים של המתאמנת האישית בהשוואה לממוצע הכללי של כלל משתמשי האפליקציה ב-30 הימים האחרונים.
קיצורי דרך: מעבר מהיר בלחיצה אחת לצ'אט מול המאמנת ולספריית האימונים.
3. כרטיסיית אימונים ובונה אימונים (/workouts)
כרטיסיות אימונים (Workout Cards): תצוגת כל האימונים של המתאמנת (אימון A, B, C) עם אינדיקטור ויזואלי "אימון נוכחי".
ספריית תרגילים (Exercise Library): מאגר תרגילים מובנה המסווג לפי קבוצות שרירים (חזה, גב, רגליים, זרועות, ליבה) ותרגילים עם/ללא משקל.
בונה אימונים (Custom Builder): ממשק להרכבת אימון חדש מתוך הספרייה.
אכיפת מגבלת תרגילים: חסם עליון קשיח של מקסימום 8 תרגילים באימון בודד. ניסיון הוספה מעבר למגבלה נחסם בשרת ובלקוח.
4. מסך אימון פעיל (/active-workout/:id)
שעון עצר בלייב (Real-time Stopwatch): טיימר המתחיל לרוץ אוטומטית עם הלחיצה על "התחלת אימון".
טופס הזנת משקלים וחזרות: קלט מספרי למשקל (ק"ג) ומספר חזרות לכל סט שבוצע.
כפתור "סיום אימון": עצירת הטיימר, שמירת נתוני האימון ב-Database, ועדכון אוטומטי של מדדי הממוצע במערכת.
5. צ'אט בלייב עם המאמנת (/chat)
חלון תכתובת הודעות בזמן אמת מבוסס Socket.io.
תצוגת סטטוס מחובר/לא מחובר, היסטוריית הודעות, וחיווי על קבלת הודעות חדשות.
התראות אוטומטיות מהמערכת (לדוגמה: "המתאמנת סיימה את אימון A ב-45 דקות").
6. פורטל ניהול למאמנת (/trainer-admin)
רשימת מתאמנות: תצוגת כל משתמשי האפליקציה עם אפשרות חיפוש וסינון.
פרופיל מתאמנת ומעקב: צפייה בהיסטוריית אימונים ובמדדי התקדמות.
עורך אימונים מתקדם: הרשאות מלאות למאמנת להוסיף, לערוך או להחליף תוכניות אימון ותרגילים עבור כל מתאמנת.
🛠 מפרט טכנולוגי (Tech Stack)
Frontend
Core: React 18 (Vite Build Tool)
Routing: React Router v6
State Management: Zustand
UI & Styling: TailwindCSS / Material-UI (MUI)
Data Visualization: Recharts
Real-time Client: Socket.io-client
HTTP Client: Axios (עם Interceptors להעברת Bearer Token)
Backend
Runtime & Framework: Node.js + Express.js (MVC Architecture)
Authentication: JWT (JSON Web Tokens) & Password Hashing
Real-time Server: Socket.io
Validation: Express-Validator
Error Handling: Centralized Error Handling Middleware
Database
Database: MongoDB
ODM: Mongoose
Queries & Aggregations: Mongoose Aggregation Pipelines
DevOps & Environment
Containerization: Docker & Docker Compose
Version Control: Git & GitHub (GitHub Projects Kanban)
Deployment: Render / Railway / AWS EC2
🗄 ארכיטקטורת נתונים (Database Schema)
Entity Relationships
User (1) ─── (N) Workout
Workout (1) ─── (N) Embedded WorkoutExercises (תרגילים מוטמעים, מקסימום 8)
User (1) ─── (N) WorkoutLog
WorkoutLog (1) ─── (N) Embedded SetLogs (סטים מוטמעים)
User (1) ─── (N) ChatMessage
Mongoose Schemas Summary
// User Schema
const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  userRole: { type: String, enum: ['trainee', 'trainer'], default: 'trainee' }
}, { timestamps: true });

// Exercise Schema
const exerciseSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  category: { type: String, required: true, enum: ['chest', 'back', 'legs', 'shoulders', 'arms', 'core', 'cardio'] },
  requiresWeight: { type: Boolean, default: true },
  defaultSets: { type: Number, default: 3 },
  defaultReps: { type: Number, default: 10 }
}, { timestamps: true });

// Workout Schema (Max 8 Exercises Validation)
const workoutSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  isCurrent: { type: Boolean, default: false },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  exercises: {
    type: [{
      exerciseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Exercise', required: true },
      targetSets: { type: Number, default: 3 },
      targetReps: { type: Number, default: 10 },
      targetWeight: { type: Number, default: 0 },
      orderIndex: { type: Number, required: true }
    }],
    validate: [
      { validator: (arr) => arr.length <= 8, message: 'אימון אינו יכול להכיל יותר מ-8 תרגילים' },
      { validator: (arr) => arr.length > 0, message: 'אימון חייב להכיל לפחות תרגיל אחד' }
    ]
  }
}, { timestamps: true });

// WorkoutLog Schema
const workoutLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  workoutId: { type: mongoose.Schema.Types.ObjectId, ref: 'Workout', required: true },
  workoutTitle: String,
  startTime: { type: Date, required: true },
  endTime: { type: Date, required: true },
  durationSeconds: { type: Number, required: true },
  sets: [{
    exerciseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Exercise', required: true },
    setNumber: { type: Number, required: true },
    weightUsed: { type: Number, default: 0 },
    repsCompleted: { type: Number, required: true }
  }]
}, { timestamps: true });
🔌 מפרט API וקריאות בזמן אמת (API & WebSockets)
REST API Endpoints
Method
Endpoint
Authorization
Description
POST
/api/v1/auth/register
Public
הרשמת משתמשת חדשה
POST
/api/v1/auth/login
Public
התחברות וקבלת Token
GET
/api/v1/auth/me
Authenticated
שליפת פרטי המשתמשת המחוברת
GET
/api/v1/exercises
Authenticated
שליפת ספריית התרגילים
POST
/api/v1/workouts
Authenticated
יצירת אימון חדש (אכיפת מגבלת 8 תרגילים)
GET
/api/v1/workouts/my-workouts
Authenticated
שליפת כל האימונים של המשתמשת
PUT
/api/v1/workouts/:id/set-current
Authenticated
הגדרת אימון כ"אימון נוכחי"
POST
/api/v1/workout-logs/start
Authenticated
התחלת אימון ותזמון טיימר בשרת
POST
/api/v1/workout-logs/finish
Authenticated
סיום אימון ושמירת משקלים וחזרות
GET
/api/v1/analytics/user-vs-average
Authenticated
חישוב ממוצע המשתמשת מול כלל המשתמשות
GET
/api/v1/chat/messages/:otherUserId
Authenticated
שליפת היסטוריית שיחה
GET
/api/v1/trainer/trainees
Trainer Only
שליפת רשימת המתאמנות (מאמנת בלבד)
PUT
/api/v1/trainer/trainees/:userId/workouts/:workoutId
Trainer Only
עריכת אימון למתאמנת (מאמנת בלבד)

WebSocket Events (Socket.io)
Event Name
Direction
Payload
Description
join_room
Client ➔ Server
{ userId }
התחברות לחדר צ'אט אישי
send_message
Client ➔ Server
{ receiverId, message }
שליחת הודעה בזמן אמת
receive_message
Server ➔ Client
{ senderId, message, createdAt }
קבלת הודעה בזמן אמת
workout_completed_notice
Server ➔ Client
{ traineeName, workoutTitle, durationMinutes }
התראה אוטומטית למאמנת על סיום אימון

👩‍💻 חלוקת עבודה בצוות (4 משתתפות)
משתתפת
אחריות רוחבית (Horizontal Domain)
פיצ'ר אנכי מקצה לקצה (Vertical Full-Stack Feature)
משתתפת 1
אבטחה, אימות והרשאות (Auth, JWT, Express Middleware)
דשבורד ראשי וגרף ממוצעים: מסך בית, כרטיס אימון נוכחי, ושאילתת Aggregation ב-MongoDB לחישוב ממוצעי ביצועים מול כלל המשתמשים בשילוב Recharts.
משתתפת 2
ארכיטקטית DB (Mongoose Schemas) וניהול State גלובלי (Zustand)
בונה אימונים ומגבלת תרגילים: ספריית תרגילים, יצירת אימון אישי, מנגנון "אימון נוכחי", ואכיפת מגבלת כמות תרגילים (Validation) בשרת ובלקוח.
משתתפת 3
תשתיות API ב-Express, ולידציות (Express-Validator) וטיפול אחיד בשגיאות
מסך אימון פעיל וטיימר בלייב: רכיב שעון עצר בלייב, טופס קליטת משקלים וחזרות לכל סט בזמן אמת, וכפתור "סיום אימון" השומר את יומן האימון והסטים.
משתתפת 4
תקשורת בזמן אמת (Socket.io) ותשתיות פריסה (Docker / Render)
צ'אט בלייב ופורטל המאמנת: צ'אט בזמן אמת בין מתאמנת למאמנת, התראות סיום אימון אוטומטיות, ודשבורד ניהול למאמנת לצפייה ועריכת אימוני המתאמנות.

🚀 הוראות התקנה והרצה לוקאלית
דרישות מוקדמות
Node.js (גרסה 18 ומעלה)
MongoDB (שרת מותקן לוקאלית או חשבון ב-MongoDB Atlas)
Git
שלבי התקנה
שכפול הפרויקט: שכפול מאגר הקוד מ-GitHub ומעבר לתיקיית הפרויקט.
הגדרת השרת (Backend): התקנת החבילות באמצעות npm install בתיקיית server, הגדרת משתני סביבה בקובץ .env (פורט, מחרוזת התחברות ל-MongoDB, מפתח JWT), והרצת השרת במצב פיתוח (npm run dev).
הגדרת הלקוח (Frontend): התקנת החבילות בתיקיית client, הגדרת כתובת ה-API וה-Socket בקובץ .env, והרצת הלקוח (npm run dev).
🐳 הגדרה והרצה באמצעות Docker
ניתן להריץ את כל סביבת הפיתוח (MongoDB, Backend, Frontend) בפקודה אחת באמצעות Docker Compose (docker-compose up --build).
📌 מתודולוגיית עבודה ו-Git Guidelines
ניהול משימות: מעקב שוטף ב-GitHub Projects (Kanban Board) בשדות: To Do, In Progress, In Review, Done.
ענפים ב-Git: לכל פיצ'ר נפתח ענף ייעודי מתוך main (כגון feature/auth-jwt, feature/workout-builder, feature/active-timer, feature/live-chat).
Pull Requests (PRs): מיזוג לענף main יבוצע אך ורק דרך Pull Request המאושר על ידי חברת צוות נוספת לאחר סקירת קוד (Code Review).
שגרת סנכרון: פגישת Weekly שבועית, ומעבר לפגישות Dailies בשבוע הסופי לקראת ההגשה.
נוצר עבור פרויקט גמר MERN – תוכנית הדסים
>>>>>>> 44b1c82ce524572aa7c138aa7074233aabdf8afa
