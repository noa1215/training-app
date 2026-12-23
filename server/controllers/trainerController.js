// הקובץ מיועד להכיל פעולות ניהול עבור מאמנת ורשימת המתאמנים שלה.
// בהמשך יתווספו בו שליפת התקדמות ועדכון תוכניות אימון.

import mongoose from "mongoose";
import User from "../models/User.js";

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// GET /api/v1/trainer/trainees
export const getTrainees = async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(parseInt(req.query.limit, 10) || 20, 100);

    const filter = { role: "trainee" };

    const search = String(req.query.search || "").trim();
    if (search) {
      const rx = { $regex: escapeRegex(search), $options: "i" };
      filter.$or = [{ fullName: rx }, { email: rx }];
    }

    const [trainees, total] = await Promise.all([
      User.find(filter)
        .select("fullName email workoutPlan createdAt updatedAt")
        .sort({ fullName: 1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      User.countDocuments(filter),
    ]);

    res.status(200).json({
      status: "success",
      results: trainees.length,
      total,
      page,
      data: { trainees },
    });
  } catch (err) {
    console.error("getTrainees error:", err);
    res.status(500).json({ status: "error", message: "שגיאת שרת" });
  }
};

// PUT /api/v1/trainer/trainees/:id/workout
export const updateTraineeWorkout = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res
        .status(400)
        .json({ status: "fail", message: "מזהה מתאמנת לא תקין" });
    }

    const title = String(req.body?.title || "").trim();
    const description = String(req.body?.description || "").trim();

    if (title.length < 2) {
      return res.status(400).json({
        status: "fail",
        message: "כותרת התוכנית חייבת להכיל לפחות 2 תווים",
      });
    }

    // מעדכנים רק משתמשת עם role של trainee
    const trainee = await User.findOneAndUpdate(
      { _id: id, role: "trainee" },
      { $set: { workoutPlan: { title, description, updatedAt: new Date() } } },
      { new: true, runValidators: true },
    ).select("fullName email workoutPlan");

    if (!trainee) {
      return res
        .status(404)
        .json({ status: "fail", message: "המתאמנת לא נמצאה" });
    }

    res.status(200).json({ status: "success", data: { trainee } });
  } catch (err) {
    if (err.name === "ValidationError") {
      const message = Object.values(err.errors)
        .map((e) => e.message)
        .join(", ");
      return res.status(400).json({ status: "fail", message });
    }
    console.error("updateTraineeWorkout error:", err);
    res.status(500).json({ status: "error", message: "שגיאת שרת" });
  }
};
