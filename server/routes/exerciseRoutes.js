// הקובץ מיועד לתאר את נתיבי הגישה לספריית התרגילים.
// בהמשך יוגדרו בו נתיבי שליפה וסינון של תרגילים.
import express from "express";
import {
    getExercises,
    getExerciseHeatmap,
    generateWorkout
} from "../controllers/exerciseController.js";

const router = express.Router();

router.get("/", getExercises);
router.get("/:id/heatmap", getExerciseHeatmap);
router.post("/generate", generateWorkout);


export default router;