import { useState, useEffect } from "react";
import { connectSocket, finishWorkout as emitWorkoutFinished } from "../socket";
export default function useActiveWorkout() {
  const [seconds, setSeconds] = useState(28 * 60 + 45);
  const [running, setRunning] = useState(true);
  const [finished, setFinished] = useState(false);
  const [completedSets, setCompletedSets] = useState([
    true,
    false,
    false,
    false,
  ]);

  useEffect(() => {
    if (!running || finished) return;
    const timer = setInterval(
      () => setSeconds((previous) => previous + 1),
      1000,
    );
    return () => clearInterval(timer);
  }, [running, finished]);
  useEffect(() => {
    connectSocket();
  }, []);
  function formatTime(sec) {
    return [Math.floor(sec / 3600), Math.floor((sec % 3600) / 60), sec % 60]
      .map((value) => String(value).padStart(2, "0"))
      .join(":");
  }
  function toggleTimer() {
    if (!finished) setRunning((previous) => !previous);
  }
  function toggleSet(index) {
    setCompletedSets((previous) =>
      previous.map((value, i) => (i === index ? !value : value)),
    );
  }
  async function handleFinishWorkout() {
  try {
    await emitWorkoutFinished("האימון הסתיים");

    setRunning(false);
    setFinished(true);
  } catch (error) {
    console.error("שגיאה בסיום האימון:", error);
  }
}

  return { formatTime, seconds, running, finished, toggleTimer, handleFinishWorkout, completedSets, toggleSet };
}
