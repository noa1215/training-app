// הקובץ מנהל את החיבורים והאירועים בזמן אמת באמצעות Socket.IO:
// אימות חיבורים, חדרים ואירועי הודעות.
// socket/socketHandler.js
import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import User from "../models/User.js";
import ChatMessage from "../models/ChatMessage.js";

const getRoomName = (idA, idB) =>
  `chat:${[String(idA), String(idB)].sort().join(":")}`;

export const initSocket = (httpServer, allowedOrigins = ["http://localhost:5173"]) => {
  const io = new Server(httpServer, {
    cors: { origin: allowedOrigins },
  });

  // אימות טוקן בחיבור
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (!token) return next(new Error("לא מחוברת: חסר טוקן"));

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.id);
      if (!user) return next(new Error("המשתמשת לא קיימת"));

      socket.user = user;
      next();
    } catch (err) {
      next(new Error("טוקן לא תקין או שפג תוקפו"));
    }
  });

  io.on("connection", (socket) => {
    console.log(
      `Socket connected: ${socket.user.fullName} (${socket.user.role})`,
    );

    // חדר אישי: לשם נשלחות התראות על הודעות חדשות
    socket.join(`user:${socket.user._id}`);

    // חדר משותף לכל המאמנות: לשם נשלחות התראות סיום אימון
    if (socket.user.role === "trainer") socket.join("trainers");

    socket.on("chat:join", async ({ otherUserId }, ack) => {
      try {
        if (!mongoose.isValidObjectId(otherUserId)) {
          return ack?.({ ok: false, message: "מזהה משתמשת לא תקין" });
        }

        const other = await User.findById(otherUserId);
        if (!other) return ack?.({ ok: false, message: "המשתמשת לא נמצאה" });

        const roles = [socket.user.role, other.role].sort().join("-");
        if (roles !== "trainee-trainer") {
          return ack?.({
            ok: false,
            message: "שיחה אפשרית רק בין מתאמנת למאמנת",
          });
        }

        const room = getRoomName(socket.user._id, other._id);
        socket.join(room);
        ack?.({ ok: true, room });
      } catch (err) {
        console.error("chat:join error:", err);
        ack?.({ ok: false, message: "שגיאת שרת" });
      }
    });

    socket.on("send_message", async ({ otherUserId, text }, ack) => {
      try {
        const clean = String(text || "").trim();
        if (!clean || clean.length > 1000) {
          return ack?.({ ok: false, message: "הודעה לא תקינה" });
        }

        const room = getRoomName(socket.user._id, otherUserId);
        if (!socket.rooms.has(room)) {
          return ack?.({ ok: false, message: "לא הצטרפת לשיחה הזו" });
        }

        // שמירה במסד הנתונים
        const saved = await ChatMessage.create({
          senderId: socket.user._id,
          receiverId: otherUserId,
          message: clean,
        });

        // שליחה לחדר השיחה, עם הנתונים מההודעה ששמרנו
        io.to(room).emit("receive_message", {
          id: saved._id,
          from: String(socket.user._id),
          fullName: socket.user.fullName,
          text: saved.message,
          createdAt: saved.createdAt,
        });

        // התראה אישית למקבלת, גם אם אינה בחדר השיחה
        io.to(`user:${otherUserId}`).emit("message_notification", {
          id: String(saved._id),
          from: String(socket.user._id),
          fullName: socket.user.fullName,
          text: saved.message.slice(0, 100),
          createdAt: saved.createdAt,
        });

        ack?.({ ok: true });
      } catch (err) {
        console.error("send_message error:", err);
        ack?.({ ok: false, message: "שגיאת שרת" });
      }
    });

    // סימון הודעות כנקראו (הודעות שהגיעו בזמן שהשיחה פתוחה)
    socket.on("chat:read", async ({ otherUserId }) => {
      try {
        if (!mongoose.isValidObjectId(otherUserId)) return;
        await ChatMessage.updateMany(
          { senderId: otherUserId, receiverId: socket.user._id, isRead: false },
          { $set: { isRead: true } },
        );
      } catch (err) {
        console.error("chat:read error:", err);
      }
    });

    // מתאמנת מסיימת אימון: כל המאמנות המחוברות מקבלות התראה
    socket.on("workout_finished", ({ note } = {}, ack) => {
      if (socket.user.role !== "trainee") {
        return ack?.({ ok: false, message: "רק מתאמנת יכולה לסיים אימון" });
      }

      io.to("trainers").emit("workout_finished_notification", {
        traineeId: String(socket.user._id),
        fullName: socket.user.fullName,
        workoutTitle: socket.user.workoutPlan?.title || null,
        note: String(note || "")
          .trim()
          .slice(0, 200),
        finishedAt: new Date().toISOString(),
      });
      ack?.({ ok: true });
    });

    socket.on("chat:leave", ({ otherUserId }) => {
      socket.leave(getRoomName(socket.user._id, otherUserId));
    });

    socket.on("disconnect", () => {
      console.log(`Socket disconnected: ${socket.user.fullName}`);
    });
  });

  return io;
};