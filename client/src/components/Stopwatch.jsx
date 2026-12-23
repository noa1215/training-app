import { useState, useEffect } from "react";

function Stopwatch({ onStart, onStop, onReset, onTick }) {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  // הפעלת שעון העצר בזמן שהמדידה פעילה
  useEffect(() => {
    if (!isRunning) {
      return;
    }

    const interval = setInterval(() => {
      setSeconds((prevSeconds) => prevSeconds + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  // עדכון הרכיב ההורה בכל שינוי בזמן (אופציונלי)
  useEffect(() => {
    onTick?.(seconds);
  }, [seconds]);

  // המרת השניות לפורמט דקות:שניות
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  const formatTime = (value) => String(value).padStart(2, "0");

  // התחלת המדידה
  const handleStart = () => {
    setIsRunning(true);
    onStart?.();
  };

  // עצירת המדידה
  const handleStop = () => {
    setIsRunning(false);
    onStop?.();
  };

  // איפוס המדידה
  const handleReset = () => {
    setIsRunning(false);
    setSeconds(0);
    onReset?.();
  };

  return (
    <div className="stopwatch">
      <h2>משך האימון</h2>

      <h1>
        {formatTime(minutes)}:{formatTime(remainingSeconds)}
      </h1>

      {!isRunning ? (
        <button onClick={handleStart}>
          {seconds === 0 ? "התחלה" : "המשך"}
        </button>
      ) : (
        <button onClick={handleStop}>עצירה</button>
      )}

      <button onClick={handleReset}>איפוס</button>
    </div>
  );
}

export default Stopwatch;
