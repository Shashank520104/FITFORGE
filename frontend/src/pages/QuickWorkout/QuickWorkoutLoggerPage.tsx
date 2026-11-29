import { useState } from "react";
import { PageHeading } from "../../components/common/PageHeading.js";

interface WorkoutSet {
  id: number;
  setNumber: number;
  weightKg: number;
  reps: number;
  completed: boolean;
}

interface CompletedLog {
  id: string;
  exerciseName: string;
  date: string;
  totalVolumeKg: number;
  totalReps: number;
  bestSet: string;
  isPR?: boolean;
}

const COMMON_EXERCISES = [
  "Barbell Bench Press (Chest)",
  "Barbell Back Squat (Quads & Glutes)",
  "Conventional Barbell Deadlift (Back & Hams)",
  "Barbell Hip Thrust (Glutes)",
  "Overhead Shoulder Press (Delts)",
  "Lat Pulldown (Back / Lats)",
  "Barbell Bent-Over Row (Upper Back)",
  "Incline Dumbbell Press (Upper Chest)",
  "Romanian Deadlift - RDL (Hamstrings)",
  "Dumbbell Bicep Curls (Arms)",
  "Rope Tricep Pushdown (Arms)",
  "Bulgarian Split Squat (Lower Body)"
];

export function QuickWorkoutLoggerPage() {
  const [exercise, setExercise] = useState<string>("Barbell Bench Press (Chest)");
  const [sets, setSets] = useState<WorkoutSet[]>([
    { id: 1, setNumber: 1, weightKg: 60, reps: 10, completed: false },
    { id: 2, setNumber: 2, weightKg: 65, reps: 8, completed: false },
    { id: 3, setNumber: 3, weightKg: 70, reps: 6, completed: false }
  ]);

  const [loggedHistory, setLoggedHistory] = useState<CompletedLog[]>([
    {
      id: "log-1",
      exerciseName: "Barbell Back Squat (Quads & Glutes)",
      date: "Today, 7:30 AM",
      totalVolumeKg: 2160,
      totalReps: 24,
      bestSet: "90 kg × 6 reps",
      isPR: true
    }
  ]);

  const [showCelebration, setShowCelebration] = useState(false);

  // Live Metrics
  const completedSets = sets.filter(s => s.completed);
  const totalVolumeKg = sets.reduce((sum, s) => sum + (s.completed ? s.weightKg * s.reps : 0), 0);
  const totalRepsCompleted = sets.reduce((sum, s) => sum + (s.completed ? s.reps : 0), 0);

  // Estimated 1-Rep Max (Brzycki formula: Weight * (36 / (37 - reps)))
  const maxWeightSet = sets.reduce((max, s) => s.completed && s.weightKg > max.weightKg ? s : max, { weightKg: 0, reps: 1 });
  const estimated1RM = maxWeightSet.weightKg > 0
    ? Math.round(maxWeightSet.weightKg * (36 / Math.max(1, 37 - maxWeightSet.reps)))
    : 0;

  const handleSetChange = (id: number, field: "weightKg" | "reps", value: number) => {
    setSets(prev => prev.map(s => s.id === id ? { ...s, [field]: Math.max(0, value) } : s));
  };

  const toggleSetComplete = (id: number) => {
    setSets(prev => prev.map(s => s.id === id ? { ...s, completed: !s.completed } : s));
  };

  const addSet = () => {
    const lastSet = sets[sets.length - 1];
    setSets(prev => [
      ...prev,
      {
        id: Date.now(),
        setNumber: prev.length + 1,
        weightKg: lastSet ? lastSet.weightKg : 50,
        reps: lastSet ? lastSet.reps : 10,
        completed: false
      }
    ]);
  };

  const removeSet = (id: number) => {
    if (sets.length <= 1) return;
    setSets(prev => prev.filter(s => s.id !== id).map((s, idx) => ({ ...s, setNumber: idx + 1 })));
  };

  const handleSaveWorkout = () => {
    if (completedSets.length === 0) {
      alert("Please mark at least 1 set as completed before saving!");
      return;
    }

    const isPR = estimated1RM > 75; // Sample threshold

    const newLog: CompletedLog = {
      id: `log-${Date.now()}`,
      exerciseName: exercise,
      date: "Just now",
      totalVolumeKg,
      totalReps: totalRepsCompleted,
      bestSet: `${maxWeightSet.weightKg} kg × ${maxWeightSet.reps} reps`,
      isPR
    };

    setLoggedHistory([newLog, ...loggedHistory]);
    setShowCelebration(true);
    setTimeout(() => setShowCelebration(false), 3000);

    // Reset sets for next exercise
    setSets([
      { id: Date.now() + 1, setNumber: 1, weightKg: 60, reps: 10, completed: false },
      { id: Date.now() + 2, setNumber: 2, weightKg: 60, reps: 10, completed: false },
      { id: Date.now() + 3, setNumber: 3, weightKg: 60, reps: 10, completed: false }
    ]);
  };

  return (
    <div className="quick-workout-page" style={{ padding: "1.5rem", maxWidth: "1000px", margin: "0 auto" }}>
      <PageHeading
        eyebrow="LIVE TRAINING FLOOR"
        title="Quick Workout & Set Logger"
        description="Track your sets, repetitions, and weights in real-time. Automatically calculates total workout volume and 1-Rep Max personal records."
      />

      {showCelebration && (
        <div style={{ background: "rgba(212,175,55,0.2)", border: "2px solid #d4af37", borderRadius: "10px", padding: "1rem", marginBottom: "1.5rem", textAlign: "center", color: "#fff" }}>
          <h3 style={{ margin: "0 0 0.3rem 0", color: "#d4af37" }}>🔥 Workout Logged Successfully!</h3>
          <p style={{ margin: 0, fontSize: "0.95rem" }}>
            Total volume of <strong>{totalVolumeKg} kg</strong> recorded. Keep pushing progressive overload!
          </p>
        </div>
      )}

      {/* Main Logger Box */}
      <div style={{ background: "var(--card-bg, #1a221e)", borderRadius: "14px", border: "1px solid #2c3e35", padding: "1.8rem", marginBottom: "2rem" }}>
        
        {/* Exercise Dropdown */}
        <div style={{ marginBottom: "1.5rem" }}>
          <label style={{ fontSize: "0.85rem", color: "#aaa", textTransform: "uppercase", letterSpacing: "1px", fontWeight: 600, display: "block", marginBottom: "0.5rem" }}>
            Select Exercise:
          </label>
          <select
            value={exercise}
            onChange={(e) => setExercise(e.target.value)}
            style={{ width: "100%", padding: "0.9rem", borderRadius: "8px", border: "1px solid #3d5346", background: "#131b17", color: "#fff", fontSize: "1rem", fontWeight: 600 }}
          >
            {COMMON_EXERCISES.map((ex, i) => (
              <option key={i} value={ex}>{ex}</option>
            ))}
          </select>
        </div>

        {/* Live Metrics Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1rem", marginBottom: "1.8rem" }}>
          <div style={{ background: "#141e19", padding: "1rem", borderRadius: "8px", border: "1px solid #28372f", textAlign: "center" }}>
            <span style={{ fontSize: "0.75rem", color: "#888", textTransform: "uppercase" }}>Total Volume</span>
            <div style={{ fontSize: "1.5rem", fontWeight: 700, color: "#d4af37", marginTop: "0.2rem" }}>
              {totalVolumeKg} <small style={{ fontSize: "0.8rem", fontWeight: 400 }}>kg</small>
            </div>
          </div>

          <div style={{ background: "#141e19", padding: "1rem", borderRadius: "8px", border: "1px solid #28372f", textAlign: "center" }}>
            <span style={{ fontSize: "0.75rem", color: "#888", textTransform: "uppercase" }}>Completed Reps</span>
            <div style={{ fontSize: "1.5rem", fontWeight: 700, color: "#52b788", marginTop: "0.2rem" }}>
              {totalRepsCompleted} <small style={{ fontSize: "0.8rem", fontWeight: 400 }}>reps</small>
            </div>
          </div>

          <div style={{ background: "#141e19", padding: "1rem", borderRadius: "8px", border: "1px solid #28372f", textAlign: "center" }}>
            <span style={{ fontSize: "0.75rem", color: "#888", textTransform: "uppercase" }}>Estimated 1RM (Brzycki)</span>
            <div style={{ fontSize: "1.5rem", fontWeight: 700, color: "#2a9d8f", marginTop: "0.2rem" }}>
              {estimated1RM} <small style={{ fontSize: "0.8rem", fontWeight: 400 }}>kg</small>
            </div>
          </div>
        </div>

        {/* Sets Table */}
        <div style={{ marginBottom: "1.5rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "60px 1fr 1fr 120px 40px", gap: "0.8rem", paddingBottom: "0.5rem", borderBottom: "1px solid #2c3e35", fontSize: "0.8rem", color: "#888", textTransform: "uppercase", fontWeight: 600 }}>
            <span>Set</span>
            <span>Weight (kg)</span>
            <span>Reps</span>
            <span style={{ textAlign: "center" }}>Status</span>
            <span></span>
          </div>

          {sets.map((s) => (
            <div
              key={s.id}
              style={{
                display: "grid",
                gridTemplateColumns: "60px 1fr 1fr 120px 40px",
                gap: "0.8rem",
                alignItems: "center",
                padding: "0.8rem 0",
                borderBottom: "1px solid rgba(255,255,255,0.05)",
                background: s.completed ? "rgba(42, 157, 143, 0.08)" : "transparent"
              }}
            >
              <span style={{ fontWeight: 700, color: "#d4af37" }}>#{s.setNumber}</span>

              <div>
                <input
                  type="number"
                  value={s.weightKg}
                  onChange={(e) => handleSetChange(s.id, "weightKg", Number(e.target.value))}
                  style={{ width: "100%", padding: "0.6rem", borderRadius: "6px", border: "1px solid #3d5346", background: "#131b17", color: "#fff", fontSize: "1rem", fontWeight: 600 }}
                />
              </div>

              <div>
                <input
                  type="number"
                  value={s.reps}
                  onChange={(e) => handleSetChange(s.id, "reps", Number(e.target.value))}
                  style={{ width: "100%", padding: "0.6rem", borderRadius: "6px", border: "1px solid #3d5346", background: "#131b17", color: "#fff", fontSize: "1rem", fontWeight: 600 }}
                />
              </div>

              <button
                type="button"
                onClick={() => toggleSetComplete(s.id)}
                style={{
                  padding: "0.6rem",
                  borderRadius: "6px",
                  border: "none",
                  background: s.completed ? "#2a9d8f" : "#2c3e35",
                  color: s.completed ? "#000" : "#ccc",
                  fontWeight: 700,
                  cursor: "pointer",
                  fontSize: "0.85rem"
                }}
              >
                {s.completed ? "Done ✓" : "Log Set"}
              </button>

              <button
                type="button"
                onClick={() => removeSet(s.id)}
                title="Remove set"
                style={{ background: "transparent", border: "none", color: "#888", cursor: "pointer", fontSize: "1.1rem" }}
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <button
            type="button"
            onClick={addSet}
            style={{ padding: "0.75rem 1.2rem", borderRadius: "8px", border: "1px dashed #3d5346", background: "transparent", color: "#d4af37", fontWeight: 600, cursor: "pointer" }}
          >
            + Add Another Set
          </button>

          <button
            type="button"
            onClick={handleSaveWorkout}
            style={{ padding: "0.85rem 1.8rem", borderRadius: "8px", border: "none", background: "#d4af37", color: "#000", fontWeight: 700, fontSize: "1rem", cursor: "pointer" }}
          >
            💾 Save Exercise Log
          </button>
        </div>
      </div>

      {/* Logged History List */}
      <div style={{ background: "var(--card-bg, #1a221e)", borderRadius: "14px", border: "1px solid #2c3e35", padding: "1.5rem" }}>
        <h3 style={{ margin: "0 0 1rem 0", color: "#fff", fontSize: "1.2rem" }}>Recent Workout Log History</h3>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
          {loggedHistory.map((log) => (
            <div
              key={log.id}
              style={{
                background: "#141e19",
                borderRadius: "8px",
                border: "1px solid #28372f",
                padding: "1rem",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
              }}
            >
              <div>
                <strong style={{ color: "#fff", display: "block", fontSize: "1rem" }}>{log.exerciseName}</strong>
                <small style={{ color: "#888" }}>{log.date} • Best: {log.bestSet}</small>
              </div>

              <div style={{ textAlign: "right", display: "flex", alignItems: "center", gap: "1rem" }}>
                <div>
                  <span style={{ fontSize: "1.1rem", fontWeight: 700, color: "#d4af37" }}>{log.totalVolumeKg} kg</span>
                  <small style={{ display: "block", color: "#52b788" }}>{log.totalReps} total reps</small>
                </div>
                {log.isPR && (
                  <span style={{ background: "rgba(212,175,55,0.15)", border: "1px solid #d4af37", color: "#d4af37", fontSize: "0.75rem", fontWeight: 800, padding: "0.2rem 0.5rem", borderRadius: "4px" }}>
                    🔥 PR
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
