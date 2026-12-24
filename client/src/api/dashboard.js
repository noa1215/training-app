import { request } from "./request";

export const getMyWorkouts = () => request("/workouts/my-workouts");
export const getWorkoutLogs = () => request("/workout-logs");