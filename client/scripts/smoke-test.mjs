import { io } from "socket.io-client";

const BASE = (process.env.BASE_URL || "http://localhost:3000").replace(/\/+$/, "");
const API = `${BASE}/api/v1`;
const WRITE = process.env.RUN_WRITE === "1";

const creds = {
  trainer: { email: process.env.TRAINER_EMAIL, password: process.env.TRAINER_PASSWORD },
  trainee: { email: process.env.TRAINEE_EMAIL, password: process.env.TRAINEE_PASSWORD },
};

let passed = 0;
let failed = 0;
const check = (name, ok, extra = "") => {
  ok ? passed++ : failed++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${extra ? "  -> " + extra : ""}`);
};
const info = (name, extra = "") => console.log(`INFO  ${name}${extra ? "  -> " + extra : ""}`);

async function call(method, path, { token, body } = {}) {
  try {
    const res = await fetch(`${API}${path}`, {
      method,
      headers: {
        ...(body ? { "Content-Type": "application/json" } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    const json = await res.json().catch(() => ({}));
    return { status: res.status, json };
  } catch (err) {
    return { status: 0, json: {}, error: err.message };
  }
}

const connect = (token) =>
  new Promise((resolve, reject) => {
    const s = io(BASE, { auth: { token } });
    const t = setTimeout(() => { s.close(); reject(new Error("timeout")); }, 30000);
    s.on("connect", () => { clearTimeout(t); resolve(s); });
    s.on("connect_error", (e) => { clearTimeout(t); s.close(); reject(e); });
  });

const waitFor = (socket, event, ms = 6000) =>
  new Promise((resolve, reject) => {
    const t = setTimeout(() => { socket.off(event, h); reject(new Error(`לא התקבל ${event}`)); }, ms);
    const h = (data) => { clearTimeout(t); resolve(data); };
    socket.once(event, h);
  });

const emitAck = (socket, event, payload) =>
  new Promise((resolve) => {
    socket.timeout(6000).emit(event, payload, (err, res) => resolve(err ? { ok: false, message: "timeout" } : res));
  });

async function main() {
  console.log(`\nשרת: ${BASE}  |  בדיקות כתיבה: ${WRITE ? "פעילות" : "כבויות (RUN_WRITE=1 להפעלה)"}\n`);

  if (Object.values(creds).some((c) => !c.email || !c.password)) {
    console.log("חסרים TRAINER_EMAIL, TRAINER_PASSWORD, TRAINEE_EMAIL או TRAINEE_PASSWORD");
    process.exit(1);
  }

  // 0. השרת ב-Render נרדם: מעירים אותו (עד כדקה וחצי)
  console.log("מעירה את השרת...");
  let alive = false;
  for (let i = 0; i < 18 && !alive; i++) {
    try {
      const r = await fetch(BASE);
      alive = r.ok;
    } catch {
      /* ממשיכים לנסות */
    }
    if (!alive) await new Promise((r) => setTimeout(r, 5000));
  }
  check("השרת עונה", alive, alive ? "" : "בדקי את BASE_URL ואת הלוגים ב-Render");
  if (!alive) return;

  // 1. התחברות
  const t = await call("POST", "/auth/login", { body: creds.trainer });
  const s = await call("POST", "/auth/login", { body: creds.trainee });
  check("login מאמנת", t.status === 200 && !!t.json.token, `status ${t.status}`);
  check("login מתאמנת", s.status === 200 && !!s.json.token, `status ${s.status}`);
  if (!t.json.token || !s.json.token) return;

  const trainerToken = t.json.token;
  const traineeToken = s.json.token;
  const trainer = t.json.data.user;
  const trainee = s.json.data.user;
  check("תפקיד המאמנת הוא trainer", trainer.role === "trainer", trainer.role);
  check("תפקיד המתאמנת הוא trainee", trainee.role === "trainee", trainee.role);

  const bad = await call("POST", "/auth/login", { body: { email: creds.trainee.email, password: "x-wrong-pass" } });
  check("login עם סיסמה שגויה נדחה", bad.status === 401, `status ${bad.status}`);

  const me = await call("GET", "/auth/me", { token: traineeToken });
  check("GET /auth/me עם טוקן", me.status === 200, `status ${me.status}`);
  const noToken = await call("GET", "/auth/me");
  check("GET /auth/me בלי טוקן נדחה", noToken.status === 401, `status ${noToken.status}`);

  // 2. פורטל מאמנת
  const guard = await call("GET", "/trainer/trainees");
  check("/trainer/trainees בלי טוקן: 401", guard.status === 401, `status ${guard.status}`);
  const forbid = await call("GET", "/trainer/trainees", { token: traineeToken });
  check("/trainer/trainees עם טוקן מתאמנת: 403", forbid.status === 403, `status ${forbid.status}`);
  const list = await call("GET", "/trainer/trainees", { token: trainerToken });
  const trainees = list.json?.data?.trainees || [];
  check("GET /trainer/trainees כמאמנת", list.status === 200, `status ${list.status}, ${trainees.length} מתאמנות`);
  check("המתאמנת שלי מופיעה ברשימה", trainees.some((x) => x._id === trainee.id));

  const search = await call("GET", `/trainer/trainees?search=${encodeURIComponent(creds.trainee.email.slice(0, 5))}`, { token: trainerToken });
  check("חיפוש לפי אימייל מחזיר תוצאות", search.status === 200 && (search.json?.data?.trainees || []).length > 0, `status ${search.status}`);

  // 3. צ'אט (REST)
  const tc = await call("GET", "/chat/contacts", { token: trainerToken });
  const sc = await call("GET", "/chat/contacts", { token: traineeToken });
  check("GET /chat/contacts מאמנת", tc.status === 200, `status ${tc.status}`);
  check("GET /chat/contacts מתאמנת", sc.status === 200, `status ${sc.status}`);
  check("המאמנת רואה את המתאמנת", (tc.json?.data?.contacts || []).some((c) => c._id === trainee.id));
  check("המתאמנת רואה את המאמנת", (sc.json?.data?.contacts || []).some((c) => c._id === trainer.id));
  check("בכל איש קשר יש unreadCount", (tc.json?.data?.contacts || []).every((c) => typeof c.unreadCount === "number"));

  const conv = await call("GET", `/chat/${trainee.id}`, { token: trainerToken });
  check("GET /chat/:userId (היסטוריה)", conv.status === 200 && Array.isArray(conv.json?.data?.messages), `status ${conv.status}`);
  const convBad = await call("GET", "/chat/not-an-id", { token: trainerToken });
  check("GET /chat/ עם מזהה שגוי: 400", convBad.status === 400, `status ${convBad.status}`);

  // 4. מקורות הדשבורד
  const w = await call("GET", "/workouts/my-workouts", { token: traineeToken });
  const workouts = w.json?.data || [];
  check("GET /workouts/my-workouts", w.status === 200 && Array.isArray(workouts), `status ${w.status}, ${workouts.length} אימונים`);
  const current = Array.isArray(workouts) ? workouts.find((x) => x.isCurrent) : null;
  info("אימון נוכחי למתאמנת הזו", current ? current.title : "אין אימון עם isCurrent=true (הכרטיס בדשבורד יציג 'לא נבחר')");

  const logs = await call("GET", "/workout-logs", { token: traineeToken });
  check("GET /workout-logs", logs.status === 200 && Array.isArray(logs.json?.data), `status ${logs.status}, ${(logs.json?.data || []).length} אימונים שנשמרו`);

  // 5. Socket
  let trainerSock;
  let traineeSock;
  try {
    trainerSock = await connect(trainerToken);
    traineeSock = await connect(traineeToken);
    check("חיבור Socket של שתיהן", true);
  } catch (err) {
    check("חיבור Socket", false, err.message);
    return;
  }

  try {
    const finished = waitFor(trainerSock, "workout_finished_notification");
    const ack = await emitAck(traineeSock, "workout_finished", { note: "בדיקה אוטומטית" });
    check("מתאמנת מדווחת על סיום אימון", ack?.ok === true, ack?.message || "");
    const n = await finished.catch(() => null);
    check("המאמנת מקבלת התראת סיום אימון", !!n && n.traineeId === trainee.id);

    const wrong = await emitAck(trainerSock, "workout_finished", {});
    check("מאמנת לא יכולה לסיים אימון", wrong?.ok === false);

    if (WRITE) {
      const j1 = await emitAck(trainerSock, "chat:join", { otherUserId: trainee.id });
      const j2 = await emitAck(traineeSock, "chat:join", { otherUserId: trainer.id });
      check("שתיהן באותו חדר", j1?.ok && j2?.ok && j1.room === j2.room, j1?.room || j1?.message);

      const gotMsg = waitFor(trainerSock, "receive_message");
      const gotNote = waitFor(trainerSock, "message_notification");
      const sent = await emitAck(traineeSock, "send_message", { otherUserId: trainer.id, text: "הודעת בדיקה אוטומטית" });
      check("send_message", sent?.ok === true, sent?.message || "");
      const m = await gotMsg.catch(() => null);
      const note = await gotNote.catch(() => null);
      check("receive_message אצל המאמנת", !!m && m.text === "הודעת בדיקה אוטומטית");
      check("message_notification אצל המאמנת", !!note && note.from === trainee.id);

      const after = await call("GET", `/chat/${trainee.id}`, { token: trainerToken });
      check("ההודעה נשמרה בהיסטוריה", (after.json?.data?.messages || []).some((x) => x.message === "הודעת בדיקה אוטומטית"));

      const put = await call("PUT", `/trainer/trainees/${trainee.id}/workout`, {
        token: trainerToken,
        body: { title: "תוכנית בדיקה", description: "נכתבה על ידי סקריפט הבדיקה" },
      });
      check("PUT /trainer/trainees/:id/workout", put.status === 200 && put.json?.data?.trainee?.workoutPlan?.title === "תוכנית בדיקה", `status ${put.status}`);
    }
  } finally {
    trainerSock.close();
    traineeSock.close();
  }
}
main()
  .catch((err) => {
    console.error("הבדיקה נעצרה:", err);
    failed++;
  })
  .finally(() => {
    console.log(`\nסיכום: ${passed} עברו, ${failed} נכשלו\n`);
    process.exit(failed ? 1 : 0);
  });