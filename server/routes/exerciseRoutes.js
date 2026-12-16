// הקובץ מיועד לתאר את נתיבי הגישה לספריית התרגילים.
// בהמשך יוגדרו בו נתיבי שליפה וסינון של תרגילים.

import express from "express";
import { getExercises } from "../controllers/exerciseController.js";

const router = express.Router();

router.get("/", getExercises);

export default router;
