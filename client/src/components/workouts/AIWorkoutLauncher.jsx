import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import AIWorkoutGenerator from "./AIWorkoutGenerator";
import "./AIWorkout.css";

export default function AIWorkoutLauncher({ floating = false }) {
  const dialogRef = useRef(null);
  const navigate = useNavigate();
  const [session, setSession] = useState(0);

  const showGenerator = () => {
    if (!dialogRef.current?.open) {
      dialogRef.current?.showModal();
    }
  };

  const closeGenerator = () => {
    dialogRef.current?.close();
  };

  const handleGenerated = (workout) => {
    closeGenerator();

    navigate("/workouts", {
      state: {
        generatedWorkout: workout
      }
    });
  };

  return (
    <>
      <button
        type="button"
        className={`ai-launcher ${floating ? "ai-floating" : ""}`}
        onClick={showGenerator}
        title="בונה אימונים עם AI"
        aria-label="בונה אימונים עם AI"
      >
        <span className="material-symbols-outlined">
          auto_awesome
        </span>
      </button>

      <dialog
        ref={dialogRef}
        className="ai-workout-dialog"
        dir="rtl"
        aria-label="בונה אימונים חכם"
        onClose={() => setSession(previous => previous + 1)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeGenerator();
          }
        }}
      >
        <div className="ai-dialog-shell">

          <div className="ai-dialog-topbar">

            <span className="ai-brand">
              <span className="material-symbols-outlined">
                auto_awesome
              </span>
              SETLINE AI
            </span>

            <button
              type="button"
              className="ai-close"
              onClick={closeGenerator}
              aria-label="סגירת החלון"
            >
              <span className="material-symbols-outlined">
                close
              </span>
            </button>

          </div>

          <AIWorkoutGenerator
            key={session}
            onGenerated={handleGenerated}
          />

        </div>
      </dialog>
    </>
  );
}