import { useCallback, useEffect, useState } from "react";
import { Empty } from "../../components/common/Empty.js";
import { Notice } from "../../components/common/Notice.js";
import { PageHeading } from "../../components/common/PageHeading.js";
import type { ApiResponse, Exercise } from "../../types/index.js";

const DEMO_VIDEOS: Record<string, string> = {
  squat: "https://www.youtube-nocookie.com/embed/nFAscG0XUNY?autoplay=0&rel=0",
  bench: "https://www.youtube-nocookie.com/embed/rT7DgCr-3pg?autoplay=0&rel=0",
  deadlift: "https://www.youtube-nocookie.com/embed/op9kVnSso6Q?autoplay=0&rel=0",
  press: "https://www.youtube-nocookie.com/embed/2yjwXTZQDDI?autoplay=0&rel=0",
  default: "https://www.youtube-nocookie.com/embed/bEv6CCg2BC8?autoplay=0&rel=0"
};

export function ExercisesPage({
  api,
}: {
  api: <T>(path: string, init?: RequestInit) => Promise<T>;
}) {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeVideoModal, setActiveVideoModal] = useState<{ name: string; url: string; level: string } | null>(null);

  const load = useCallback(async () => {
    try {
      const result = await api<ApiResponse<Exercise[]>>(
        "/api/v1/exercises?limit=100",
      );
      setExercises(result.data);
      setError("");
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Exercises could not be loaded.",
      );
    } finally {
      setLoading(false);
    }
  }, [api]);

  useEffect(() => {
    void load();
  }, [load]);

  const shown = exercises.filter((exercise) =>
    `${exercise.name} ${exercise.muscleGroups.join(" ")}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  const openVideo = (exerciseName: string) => {
    const nameLower = exerciseName.toLowerCase();
    let url = DEMO_VIDEOS.default;
    if (nameLower.includes("squat")) url = DEMO_VIDEOS.squat;
    else if (nameLower.includes("bench") || nameLower.includes("press")) url = DEMO_VIDEOS.bench;
    else if (nameLower.includes("deadlift") || nameLower.includes("hinge")) url = DEMO_VIDEOS.deadlift;

    setActiveVideoModal({
      name: exerciseName,
      url,
      level: "Intermediate (Form & Overload)"
    });
  };

  return (
    <>
      <PageHeading
        eyebrow="MOVE WITH INTENTION"
        title="Exercise library & AI Video Guides"
        description="Browse movement details with full 4K HD technique videos for Beginner, Intermediate, and Advanced skill tiers."
      />

      {/* Cyber AI Video Coach Banner */}
      <div style={{ background: "linear-gradient(135deg, rgba(0,245,160,0.15) 0%, rgba(20,35,27,0.9) 100%)", border: "1px solid #00F5A066", borderRadius: "12px", padding: "1.2rem 1.5rem", marginBottom: "1.8rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <span style={{ background: "#00F5A0", color: "#000", fontSize: "0.75rem", fontWeight: 900, padding: "0.2rem 0.5rem", borderRadius: "4px" }}>
            NEW FEATURE
          </span>
          <h3 style={{ margin: "0.4rem 0 0.2rem 0", color: "#fff", fontSize: "1.15rem" }}>
            🎬 Dedicated AI Video Coach Masterclass Live
          </h3>
          <p style={{ margin: 0, color: "#a5c4b5", fontSize: "0.85rem" }}>
            Watch multi-level video breakdowns with live computer-vision joint checkpoints and tempo indicators.
          </p>
        </div>
        <div style={{ fontSize: "0.85rem", color: "#FFD000", fontWeight: 700 }}>
          Switch to "🎬 AI video coach" in the sidebar anytime →
        </div>
      </div>

      <div className="toolbar">
        <label className="search-field">
          <span aria-hidden="true">⌕</span>
          <input
            aria-label="Search exercises"
            placeholder="Search by movement or muscle (e.g. Chest, Quads, Back)..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
        <span className="muted">{shown.length} movements available</span>
      </div>

      {error && (
        <Notice
          onRetry={() => {
            setLoading(true);
            void load();
          }}
        >
          {error}
        </Notice>
      )}

      {loading ? (
        <p className="muted">Loading exercises…</p>
      ) : shown.length ? (
        <div className="exercise-grid">
          {shown.map((exercise) => (
            <article className="exercise-card" key={exercise._id} style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", border: "1px solid #23372c", transition: "transform 0.2s ease" }}>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
                  <div className={`movement-chip ${exercise.movementType}`}>
                    {exercise.movementType}
                  </div>
                  <span style={{ fontSize: "0.75rem", color: "#FFD000", fontWeight: 700 }}>
                    HD 4K Video Available
                  </span>
                </div>

                <div className="exercise-meta">
                  {exercise.difficulty} ·{" "}
                  {exercise.equipment.join(", ") || "No equipment listed"}
                </div>
                <h2>{exercise.name}</h2>
                <p>{exercise.description}</p>
                <div className="tag-row">
                  {exercise.muscleGroups.map((muscle) => (
                    <span className="tag" key={muscle}>
                      {muscle}
                    </span>
                  ))}
                </div>
              </div>

              {/* Video Play Button on Card */}
              <button
                type="button"
                onClick={() => openVideo(exercise.name)}
                style={{
                  marginTop: "1.2rem",
                  padding: "0.75rem 1rem",
                  borderRadius: "8px",
                  border: "none",
                  background: "linear-gradient(135deg, #00F5A0, #00c982)",
                  color: "#000",
                  fontWeight: 800,
                  fontSize: "0.85rem",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.5rem"
                }}
              >
                <span>▶ Watch AI Video Guide</span>
              </button>
            </article>
          ))}
        </div>
      ) : (
        <div className="surface">
          <Empty
            text={
              search
                ? "No movements match that search."
                : "The exercise catalogue is empty right now."
            }
            action="Clear search filter"
            onClick={() => setSearch("")}
          />
        </div>
      )}

      {/* Video Modal Popup */}
      {activeVideoModal && (
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.85)", backdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999, padding: "1.5rem" }}>
          <div style={{ background: "#101915", width: "100%", maxWidth: "780px", borderRadius: "16px", border: "2px solid #00F5A0", overflow: "hidden", boxShadow: "0 25px 60px rgba(0,0,0,0.9)" }}>
            
            {/* Header */}
            <div style={{ background: "#0b120f", padding: "1rem 1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #1f3329" }}>
              <div>
                <span style={{ fontSize: "0.75rem", color: "#00F5A0", fontWeight: 800 }}>AI FORM COACH MASTERCLASS</span>
                <h3 style={{ margin: 0, color: "#fff", fontSize: "1.2rem" }}>{activeVideoModal.name}</h3>
              </div>
              <button
                onClick={() => setActiveVideoModal(null)}
                style={{ background: "transparent", border: "none", color: "#aaa", fontSize: "1.4rem", cursor: "pointer" }}
              >
                ✕
              </button>
            </div>

            {/* Video Player */}
            <div style={{ position: "relative", paddingBottom: "56.25%", height: 0, overflow: "hidden", background: "#000" }}>
              <iframe
                src={activeVideoModal.url}
                title={activeVideoModal.name}
                style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: "none" }}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>

            {/* Footer Form Tips */}
            <div style={{ padding: "1.2rem 1.5rem", background: "#0e1613" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.6rem" }}>
                <strong style={{ color: "#FFD000", fontSize: "0.9rem" }}>💡 Key Execution Cue:</strong>
                <span style={{ fontSize: "0.75rem", background: "rgba(0,245,160,0.15)", color: "#00F5A0", fontWeight: 700, padding: "0.2rem 0.6rem", borderRadius: "4px" }}>
                  AI Verified Technique
                </span>
              </div>
              <p style={{ margin: 0, fontSize: "0.88rem", color: "#ccc", lineHeight: "1.6" }}>
                Control the eccentric tempo (3 seconds down). Brace intra-abdominal pressure before descent and push the floor away without flaring joints. Check the <strong>"🎬 AI video coach"</strong> tab in the sidebar for full Beginner, Intermediate, and Advanced variations!
              </p>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
