<div dir="rtl">

# 🏋️‍♀️ אפליקציית כושר ואימונים אישיים – MERN Stack

**פרויקט גמר – תוכנית הדסים | A656 FullStack**

| | |
|---|---|
| **צוות פיתוח** | 4 משתתפות |
| **טכנולוגיות ליבה** | MongoDB, Express.js, React (Vite), Node.js, Socket.io, Docker |

---

## 📋 תוכן עניינים

1. [אודות הפרויקט](#-אודות-הפרויקט)
2. [ארכיטקטורת דפים ומסכים](#-ארכיטקטורת-דפים-ומסכים)
3. [מפרט טכנולוגי (Tech Stack)](#-מפרט-טכנולוגי-tech-stack)
4. [ארכיטקטורת נתונים (Database Schema)](#-ארכיטקטורת-נתונים-database-schema)
5. [מפרט API וקריאות בזמן אמת](#-מפרט-api-וקריאות-בזמן-אמת)
6. [חלוקת עבודה בצוות](#-חלוקת-עבודה-בצוות-4-משתתפות)
7. [הוראות התקנה והרצה לוקאלית](#-הוראות-התקנה-והרצה-לוקאלית)
8. [הגדרה והרצה באמצעות Docker](#-הגדרה-והרצה-באמצעות-docker)
9. [מתודולוגיית עבודה ו-Git Guidelines](#-מתודולוגיית-עבודה-ו-git-guidelines)

---

## 💡 אודות הפרויקט

אפליקציית הכושר מחברת בין מתאמנות לבין מאמנת כושר אישית בממשק דיגיטלי מתקדם.

**יכולות עיקריות:**

- ניהול וביצוע של תוכניות אימון.
- הרכבת אימונים מותאמים אישית מתוך ספריית תרגילים מובנית, עם **מגבלה קשיחה של 8 תרגילים לאימון**.
- מעקב בזמן אמת אחר זמן האימון, המשקלים והחזרות.
- השוואת ההתקדמות האישית לממוצע הביצועים של כלל משתמשי האפליקציה.
- ערוץ צ'אט ישיר בזמן אמת מול המאמנת.
- פורטל ניהול ייעודי למאמנת לעדכון ועריכת תוכניות האימון של המתאמנות.

---

## 📱 ארכיטקטורת דפים ומסכים

האפליקציה מורכבת מ-6 מסכים מרכזיים:

### 1. הרשמה והתחברות — `/login`, `/register`

- טופס התחברות והרשמה מאובטח, עם ולידציית שדות בשרת ובלקוח.
- בחירת תפקיד בעת הרשמה (`trainee` / `trainer`).
- ניהול Sessions באמצעות Tokens השמורים ב-LocalStorage / Cookies.

### 2. דשבורד ראשי — `/dashboard`

- **ווידג'ט אימון נוכחי:** כרטיס מובלט של האימון הפעיל, עם כפתור מהיר "התחל אימון".
- **גרף ממוצע ביצועים (Recharts):** השוואה בין ממוצע הביצועים/תדירות האימונים של המתאמנת לבין הממוצע הכללי של כלל המשתמשים ב-30 הימים האחרונים.
- **קיצורי דרך:** מעבר בלחיצה אחת לצ'אט מול המאמנת ולספריית האימונים.

### 3. כרטיסיית אימונים ובונה אימונים — `/workouts`

- **Workout Cards:** תצוגת כל האימונים של המתאמנת (אימון A, B, C) עם אינדיקטור ויזואלי "אימון נוכחי".
- **Exercise Library:** מאגר תרגילים מובנה המסווג לפי קבוצות שרירים (חזה, גב, רגליים, זרועות, ליבה), עם/בלי משקל.
- **Custom Builder:** ממשק להרכבת אימון חדש מתוך הספרייה.
- **אכיפת מגבלה:** מקסימום **8 תרגילים** באימון בודד. ניסיון הוספה מעבר למגבלה נחסם בשרת ובלקוח.

### 4. מסך אימון פעיל — `/active-workout/:id`

- **שעון עצר בלייב:** הטיימר מתחיל אוטומטית בלחיצה על "התחלת אימון".
- **טופס הזנת משקלים וחזרות:** קלט מספרי למשקל (ק"ג) ולמספר חזרות לכל סט.
- **כפתור "סיום אימון":** עוצר את הטיימר, שומר את נתוני האימון ב-Database ומעדכן אוטומטית את מדדי הממוצע במערכת.

### 5. צ'אט בלייב עם המאמנת — `/chat`

- חלון הודעות בזמן אמת מבוסס Socket.io.
- סטטוס מחובר/לא מחובר, היסטוריית הודעות וחיווי על הודעות חדשות.
- התראות אוטומטיות מהמערכת (לדוגמה: "המתאמנת סיימה את אימון A ב-45 דקות").

### 6. פורטל ניהול למאמנת — `/trainer-admin`

- **רשימת מתאמנות:** כל משתמשי האפליקציה, עם חיפוש וסינון.
- **פרופיל מתאמנת ומעקב:** צפייה בהיסטוריית אימונים ובמדדי התקדמות.
- **עורך אימונים מתקדם:** הרשאות מלאות להוספה, עריכה או החלפה של תוכניות אימון ותרגילים לכל מתאמנת.

---

## 🛠 מפרט טכנולוגי (Tech Stack)

### Frontend

| תחום | טכנולוגיה |
|---|---|
| Core | React 18 (Vite Build Tool) |
| Routing | React Router v6 |
| State Management | Zustand |
| UI & Styling | TailwindCSS / Material-UI (MUI) |
| Data Visualization | Recharts |
| Real-time Client | Socket.io-client |
| HTTP Client | Axios (עם Interceptors להעברת Bearer Token) |

### Backend

| תחום | טכנולוגיה |
|---|---|
| Runtime & Framework | Node.js + Express.js (MVC Architecture) |
| Authentication | JWT (JSON Web Tokens) & Password Hashing |
| Real-time Server | Socket.io |
| Validation | Express-Validator |
| Error Handling | Centralized Error Handling Middleware |

### Database

| תחום | טכנולוגיה |
|---|---|
| Database | MongoDB |
| ODM | Mongoose |
| Queries & Aggregations | Mongoose Aggregation Pipelines |

### DevOps & Environment

| תחום | טכנולוגיה |
|---|---|
| Containerization | Docker & Docker Compose |
| Version Control | Git & GitHub (GitHub Projects Kanban) |
| Deployment | Render / Railway / AWS EC2 |

---

## 🗄 ארכיטקטורת נתונים (Database Schema)

### קשרי גומלין (Entity Relationships)

```
User (1) ─── (N) Workout
Workout (1) ─── (N) Embedded WorkoutExercises   (תרגילים מוטמעים, מקסימום 8)
User (1) ─── (N) WorkoutLog
WorkoutLog (1) ─── (N) Embedded SetLogs         (סטים מוטמעים)
User (1) ─── (N) ChatMessage
```

### Mongoose Schemas

<div dir="ltr">

#### User

```js
const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // hashed
  userRole: { type: String, enum: ['trainee', 'trainer'], default: 'trainee' }
}, { timestamps: true });
```

#### Exercise

```js
const exerciseSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  category: {
    type: String,
    required: true,
    enum: ['chest', 'back', 'legs', 'shoulders', 'arms', 'core', 'cardio']
  },
  requiresWeight: { type: Boolean, default: true },
  defaultSets: { type: Number, default: 3 },
  defaultReps: { type: Number, default: 10 }
}, { timestamps: true });
```

#### Workout (Max 8 Exercises Validation)

```js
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
      {
        validator: (arr) => arr.length <= 8,
        message: 'אימון אינו יכול להכיל יותר מ-8 תרגילים'
      },
      {
        validator: (arr) => arr.length > 0,
        message: 'אימון חייב להכיל לפחות תרגיל אחד'
      }
    ]
  }
}, { timestamps: true });
```

#### WorkoutLog

```js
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
```

</div>

---

## 🔌 מפרט API וקריאות בזמן אמת

### REST API Endpoints

<div dir="ltr">

| Method | Endpoint | Authorization | Description |
|---|---|---|---|
| POST | `/api/v1/auth/register` | Public | הרשמת משתמשת חדשה |
| POST | `/api/v1/auth/login` | Public | התחברות וקבלת Token |
| GET | `/api/v1/auth/me` | Authenticated | שליפת פרטי המשתמשת המחוברת |
| GET | `/api/v1/exercises` | Authenticated | שליפת ספריית התרגילים |
| POST | `/api/v1/workouts` | Authenticated | יצירת אימון חדש (אכיפת מגבלת 8 תרגילים) |
| GET | `/api/v1/workouts/my-workouts` | Authenticated | שליפת כל האימונים של המשתמשת |
| PUT | `/api/v1/workouts/:id/set-current` | Authenticated | הגדרת אימון כ"אימון נוכחי" |
| POST | `/api/v1/workout-logs/start` | Authenticated | התחלת אימון ותזמון טיימר בשרת |
| POST | `/api/v1/workout-logs/finish` | Authenticated | סיום אימון ושמירת משקלים וחזרות |
| GET | `/api/v1/analytics/user-vs-average` | Authenticated | חישוב ממוצע המשתמשת מול כלל המשתמשות |
| GET | `/api/v1/chat/messages/:otherUserId` | Authenticated | שליפת היסטוריית שיחה |
| GET | `/api/v1/trainer/trainees` | Trainer Only | שליפת רשימת המתאמנות |
| PUT | `/api/v1/trainer/trainees/:userId/workouts/:workoutId` | Trainer Only | עריכת אימון למתאמנת |

</div>

### WebSocket Events (Socket.io)

<div dir="ltr">

| Event Name | Direction | Payload | Description |
|---|---|---|---|
| `join_room` | Client ➔ Server | `{ userId }` | התחברות לחדר צ'אט אישי |
| `send_message` | Client ➔ Server | `{ receiverId, message }` | שליחת הודעה בזמן אמת |
| `receive_message` | Server ➔ Client | `{ senderId, message, createdAt }` | קבלת הודעה בזמן אמת |
| `workout_completed_notice` | Server ➔ Client | `{ traineeName, workoutTitle, durationMinutes }` | התראה אוטומטית למאמנת על סיום אימון |

</div>

---

## 👩‍💻 חלוקת עבודה בצוות (4 משתתפות)

| משתתפת | אחריות רוחבית (Horizontal Domain) | פיצ'ר אנכי מקצה לקצה (Vertical Full-Stack Feature) |
|---|---|---|
| **משתתפת 1** | אבטחה, אימות והרשאות (Auth, JWT, Express Middleware) | **דשבורד ראשי וגרף ממוצעים:** מסך בית, כרטיס אימון נוכחי, ושאילתת Aggregation ב-MongoDB לחישוב ממוצעי ביצועים מול כלל המשתמשים, בשילוב Recharts |
| **משתתפת 2** | ארכיטקטית DB (Mongoose Schemas) וניהול State גלובלי (Zustand) | **בונה אימונים ומגבלת תרגילים:** ספריית תרגילים, יצירת אימון אישי, מנגנון "אימון נוכחי" ואכיפת מגבלת כמות תרגילים (Validation) בשרת ובלקוח |
| **משתתפת 3** | תשתיות API ב-Express, ולידציות (Express-Validator) וטיפול אחיד בשגיאות | **מסך אימון פעיל וטיימר בלייב:** רכיב שעון עצר, טופס קליטת משקלים וחזרות לכל סט בזמן אמת, וכפתור "סיום אימון" השומר את יומן האימון והסטים |
| **משתתפת 4** | תקשורת בזמן אמת (Socket.io) ותשתיות פריסה (Docker / Render) | **צ'אט בלייב ופורטל המאמנת:** צ'אט בזמן אמת בין מתאמנת למאמנת, התראות סיום אימון אוטומטיות, ודשבורד ניהול למאמנת לצפייה ועריכת אימוני המתאמנות |

---

## 🚀 הוראות התקנה והרצה לוקאלית

### דרישות מוקדמות

- Node.js (גרסה 18 ומעלה)
- MongoDB (שרת מותקן לוקאלית או חשבון ב-MongoDB Atlas)
- Git

### שלבי התקנה

**1. שכפול הפרויקט**

שכפלו את מאגר הקוד מ-GitHub ועברו לתיקיית הפרויקט.

**2. הגדרת השרת (Backend)**

<div dir="ltr">

```bash
cd server
npm install
```

</div>

צרו קובץ `.env` בתיקיית `server` עם המשתנים הבאים:

<div dir="ltr">

```env
PORT=5000
MONGO_URI=<מחרוזת התחברות ל-MongoDB>
JWT_SECRET=<מפתח JWT>
```

</div>

הריצו את השרת במצב פיתוח:

<div dir="ltr">

```bash
npm run dev
```

</div>

**3. הגדרת הלקוח (Frontend)**

<div dir="ltr">

```bash
cd client
npm install
```

</div>

צרו קובץ `.env` בתיקיית `client` עם כתובת ה-API וה-Socket:

<div dir="ltr">

```env
VITE_API_URL=http://localhost:5000/api/v1
VITE_SOCKET_URL=http://localhost:5000
```

</div>

הריצו את הלקוח:

<div dir="ltr">

```bash
npm run dev
```

</div>

---

## 🐳 הגדרה והרצה באמצעות Docker

ניתן להריץ את כל סביבת הפיתוח (MongoDB, Backend, Frontend) בפקודה אחת באמצעות Docker Compose:

<div dir="ltr">

```bash
docker-compose up --build
```

</div>

---

## 📌 מתודולוגיית עבודה ו-Git Guidelines

- **ניהול משימות:** מעקב שוטף ב-GitHub Projects (Kanban Board) בעמודות: `To Do` ← `In Progress` ← `In Review` ← `Done`.
- **ענפים ב-Git:** לכל פיצ'ר נפתח ענף ייעודי מתוך `main`, לדוגמה:
  - `feature/auth-jwt`
  - `feature/workout-builder`
  - `feature/active-timer`
  - `feature/live-chat`
- **Pull Requests:** מיזוג ל-`main` יבוצע אך ורק דרך Pull Request שאושר על ידי חברת צוות נוספת, לאחר סקירת קוד (Code Review).
- **שגרת סנכרון:** פגישת Weekly שבועית, ומעבר לפגישות Dailies בשבוע האחרון לקראת ההגשה.

---

<sub>נוצר עבור פרויקט גמר MERN – תוכנית הדסים</sub>

</div>
