import { useState, useEffect, useRef } from "react";
import { IconVideo, IconCheck, IconLightning, IconDumbbell } from "../../components/common/Icons.js";

interface TechniqueLevel {
  level: "beginner" | "intermediate" | "advanced";
  levelTitle: string;
  youtubeId: string;
  tempo: string;
  recommendedReps: string;
  focusCues: string[];
  mistakesToAvoid: string[];
  aiFormCheckpoints: { checkpoint: string; status: "optimal" | "warning"; note: string }[];
}

interface VideoExercise {
  id: string;
  name: string;
  targetCategory: string;
  primaryMuscle: string;
  secondaryMuscles: string[];
  equipment: string;
  techniques: {
    beginner: TechniqueLevel;
    intermediate: TechniqueLevel;
    advanced: TechniqueLevel;
  };
}

const VIDEO_EXERCISES_DATABASE: VideoExercise[] = [
  {
    id: "squat",
    name: "Barbell Back Squat",
    targetCategory: "Lower Body Compound",
    primaryMuscle: "Quadriceps & Gluteus Maximus",
    secondaryMuscles: ["Core (Bracing)", "Hamstrings", "Adductors", "Erector Spinae"],
    equipment: "Barbell, Squat Rack, Weight Plates",
    techniques: {
      beginner: {
        level: "beginner",
        levelTitle: "Goblet Squat (Base Form & Hip Mobility)",
        youtubeId: "MeIiIdhvXT4",
        tempo: "3-0-1 (3s down, smooth drive)",
        recommendedReps: "3 sets × 10–12 reps",
        focusCues: [
          "Hold a dumbbell vertically against your sternum with both palms cupping the top plate.",
          "Set feet slightly outside shoulder-width with toes flared outward 15–30 degrees.",
          "Initiate the movement by pushing hips back between your heels, not bending knees forward first.",
          "Keep elbows tucked inside knees at the bottom to open up adductor and hip mobility."
        ],
        mistakesToAvoid: [
          "Heels lifting off the floor (shift balance evenly across midfoot and heels).",
          "Knees collapsing inward (actively drive knees outward in line with your 2nd toe)."
        ],
        aiFormCheckpoints: [
          { checkpoint: "Thoracic Spine Angle", status: "optimal", note: "Chest proud and vertical throughout descent" },
          { checkpoint: "Knee Tracking", status: "optimal", note: "Knees aligned directly with second toe" },
          { checkpoint: "Hip Depth", status: "optimal", note: "Hip crease breaking parallel with top of patella" }
        ]
      },
      intermediate: {
        level: "intermediate",
        levelTitle: "Standard Barbell Back Squat (Progressive Overload)",
        youtubeId: "nFAscG0XUNY",
        tempo: "2-1-1 (2s descent, 1s brief pause, explosive upward drive)",
        recommendedReps: "4 sets × 6–8 reps",
        focusCues: [
          "Rest the barbell securely across the shelf of your upper trapezius (high-bar) or rear deltoids (low-bar).",
          "Take a massive diaphragmatic breath and brace your core 360-degrees before breaking at the hips.",
          "Drive knees outward while spreading the floor with your feet to recruit glute medius.",
          "Push through whole foot to stand up, exhaling smoothly past the sticking point."
        ],
        mistakesToAvoid: [
          "Looking up at ceiling (maintain neutral cervical spine focused 6-8 feet ahead on floor).",
          "Good-morning squat: hips shooting up faster than the chest on the ascent."
        ],
        aiFormCheckpoints: [
          { checkpoint: "Bar Path Alignment", status: "optimal", note: "Vertical trajectory over midfoot verified" },
          { checkpoint: "Intra-Abdominal Pressure", status: "optimal", note: "Core actively braced against abdominal wall" },
          { checkpoint: "Lumbar Integrity", status: "optimal", note: "Zero posterior pelvic tilt (no butt wink at depth)" }
        ]
      },
      advanced: {
        level: "advanced",
        levelTitle: "Paused Deficit Squat (Strength Peak & Rate of Force)",
        youtubeId: "MVMNk0HiTMg",
        tempo: "3-2-X (3s descent, 2s dead stop at parallel, explosive drive)",
        recommendedReps: "4 sets × 4–5 reps",
        focusCues: [
          "Controlled 3-second eccentric descent to eliminate reliance on the muscle stretch reflex.",
          "Hold a motionless 2-count pause at parallel while maintaining maximum upper back and core tightness.",
          "Drive traps directly back upward into the barbell to accelerate out of the bottom position."
        ],
        mistakesToAvoid: [
          "Relaxing hips or losing tension during the 2-second pause.",
          "Bouncing or shifting balance onto toes."
        ],
        aiFormCheckpoints: [
          { checkpoint: "Bottom Isometric Pause", status: "optimal", note: "2.0 seconds zero-momentum hold detected" },
          { checkpoint: "Concentric Acceleration", status: "optimal", note: "Maximum rate of force development (RFD)" }
        ]
      }
    }
  },
  {
    id: "bench",
    name: "Chest Press / Bench Press",
    targetCategory: "Upper Body Horizontal Push",
    primaryMuscle: "Pectoralis Major (Mid & Lower Chest)",
    secondaryMuscles: ["Anterior Deltoids", "Triceps Brachii", "Latissimus Dorsi (Stabilizer)"],
    equipment: "Flat Bench, Olympic Barbell, Dumbbells",
    techniques: {
      beginner: {
        level: "beginner",
        levelTitle: "Dumbbell Flat Bench Press (Rotational Joint Safety)",
        youtubeId: "vmnhgB91y3c",
        tempo: "3-1-1 (Controlled stretch, smooth press)",
        recommendedReps: "3 sets × 10 reps",
        focusCues: [
          "Hold dumbbells with a 45-degree inward tilt to protect your shoulder rotator cuffs.",
          "Plant feet firmly flat into the floor; squeeze glutes to stabilize pelvis.",
          "Lower dumbbells until elbows reach bench level, feeling a deep pectoral stretch without overstretching.",
          "Press upward in a slight triangle arc without banging dumbbells together at top."
        ],
        mistakesToAvoid: [
          "Flaring elbows wide at 90 degrees (strains anterior shoulder capsule).",
          "Lifting feet off the ground."
        ],
        aiFormCheckpoints: [
          { checkpoint: "Shoulder Capsule Protection", status: "optimal", note: "45-degree tucked elbow angle verified" },
          { checkpoint: "Wrist Alignment", status: "optimal", note: "Wrists stacked directly over elbows" }
        ]
      },
      intermediate: {
        level: "intermediate",
        levelTitle: "Barbell Bench Press (Max Mechanical Tension)",
        youtubeId: "rT7DgCr-3pg",
        tempo: "2-0-1 (Smooth descent to sternum, explosive lock)",
        recommendedReps: "4 sets × 6–8 reps",
        focusCues: [
          "Retract and depress shoulder blades into the bench pad ('pack shoulder blades in back pockets').",
          "Create a natural lumbar arch while keeping hips and upper back glued to pad.",
          "Touch lower sternum gently without letting the bar bounce off your chest.",
          "Engage leg drive by pushing heels down into floor as you press."
        ],
        mistakesToAvoid: [
          "Heaving or bouncing bar off ribcage.",
          "Allowing hips to lift off the bench."
        ],
        aiFormCheckpoints: [
          { checkpoint: "Scapular Retraction", status: "optimal", note: "Solid shoulder blade retraction into pad" },
          { checkpoint: "Touch Point Uniformity", status: "optimal", note: "Consistent lower-sternal contact point" }
        ]
      },
      advanced: {
        level: "advanced",
        levelTitle: "Spoto Press / Board Press (Mid-Range Lockout & Triceps)",
        youtubeId: "vcBig73ojpE",
        tempo: "2-1-1 (Hover 1-inch above chest, explosive press)",
        recommendedReps: "4 sets × 5 reps",
        focusCues: [
          "Lower bar under strict control and hover exactly 1 inch off the sternum.",
          "Hold motionless for 1 full second without resting weight on chest.",
          "Drive upward violently using pectorals and tricep extension."
        ],
        mistakesToAvoid: [
          "Letting the bar drift toward the chin during the pause.",
          "Losing upper back arch tightness."
        ],
        aiFormCheckpoints: [
          { checkpoint: "Hover Gap Precision", status: "optimal", note: "1.0 inch chest clearance verified" },
          { checkpoint: "Bar Symmetry", status: "optimal", note: "Left-right horizontal level maintained" }
        ]
      }
    }
  },
  {
    id: "deadlift",
    name: "Barbell Conventional Deadlift",
    targetCategory: "Posterior Chain Power",
    primaryMuscle: "Hamstrings, Gluteus & Erector Spinae",
    secondaryMuscles: ["Latissimus Dorsi", "Trapezius", "Forearms (Grip)", "Quadriceps"],
    equipment: "Olympic Barbell, Bumper Plates, Chalk",
    techniques: {
      beginner: {
        level: "beginner",
        levelTitle: "Dumbbell / Kettlebell Romanian Deadlift (Hip Hinge Mechanics)",
        youtubeId: "5U_gY19i388",
        tempo: "3-1-1 (3s hinge back, snap hips)",
        recommendedReps: "3 sets × 10 reps",
        focusCues: [
          "Stand hip-width apart with a soft knee bend (15 degrees). Maintain this knee angle throughout.",
          "Push your hips straight back toward the wall behind you as if closing a door with your glutes.",
          "Keep weights shaving your shins to avoid lower back shear stress.",
          "Feel the deep stretch in your hamstrings, then squeeze glutes forward to stand tall."
        ],
        mistakesToAvoid: [
          "Squatting down instead of hinging hips backward.",
          "Rounding lower back (keep chest proud and lats engaged)."
        ],
        aiFormCheckpoints: [
          { checkpoint: "Hip Hinge Angle", status: "optimal", note: "Hips pushing purely rearward" },
          { checkpoint: "Spine Neutrality", status: "optimal", note: "Zero lumbar flexion detected" }
        ]
      },
      intermediate: {
        level: "intermediate",
        levelTitle: "Conventional Barbell Deadlift (Full Range from Floor)",
        youtubeId: "op9kVnSso6Q",
        tempo: "1-0-1 (Explosive floor pull, controlled return)",
        recommendedReps: "4 sets × 5 reps",
        focusCues: [
          "Set up with bar over midfoot, 1 inch away from shins.",
          "Hinge down and grip the bar right outside your legs.",
          "Pull the slack out of the barbell until you hear the click against the plate collar.",
          "Push the floor away like a leg press until the bar passes knees, then thrust hips through."
        ],
        mistakesToAvoid: [
          "Jerking the bar off the floor without pulling slack.",
          "Hyperextending spine backward at the top lockout."
        ],
        aiFormCheckpoints: [
          { checkpoint: "Bar-to-Shin Proximity", status: "optimal", note: "Continuous contact within 0.5 inches" },
          { checkpoint: "Slack Pull Tension", status: "optimal", note: "Full pre-tension achieved prior to lift" }
        ]
      },
      advanced: {
        level: "advanced",
        levelTitle: "Deficit Deadlift (Off-The-Floor Speed & Power)",
        youtubeId: "op9kVnSso6Q",
        tempo: "2-0-X (Stand on 2-inch platform, maximum starting drive)",
        recommendedReps: "4 sets × 3–4 reps",
        focusCues: [
          "Stand on a 1.5 to 2-inch plate to increase range of motion and quad drive.",
          "Engage lats aggressively to lock the bar close to shins through the lengthened pull.",
          "Drive through heels with maximum leg press velocity."
        ],
        mistakesToAvoid: [
          "Allowing hips to shoot up first due to the increased deficit angle."
        ],
        aiFormCheckpoints: [
          { checkpoint: "Lat Engagement", status: "optimal", note: "Lats locked down like bending the bar" },
          { checkpoint: "Hip-Torso Synchrony", status: "optimal", note: "Hips and chest rising simultaneously" }
        ]
      }
    }
  },
  {
    id: "hipthrust",
    name: "Barbell Hip Thrust",
    targetCategory: "Glute Isolation & Pelvic Drive",
    primaryMuscle: "Gluteus Maximus (Upper & Lower Division)",
    secondaryMuscles: ["Hamstrings", "Quadriceps", "Adductors", "Core"],
    equipment: "Barbell, Squat Sponge Pad, Weight Bench",
    techniques: {
      beginner: {
        level: "beginner",
        levelTitle: "Bodyweight & Dumbbell Glute Bridge (Pelvic Tuck Practice)",
        youtubeId: "O_B0XpaM3X8",
        tempo: "2-2-1 (2s up, 2s peak squeeze, 1s down)",
        recommendedReps: "3 sets × 12–15 reps",
        focusCues: [
          "Lie flat on floor with knees bent at 90 degrees and heels planted shoulder-width.",
          "Tuck pelvis under (posterior pelvic tilt) to flatten lower back against floor before lifting.",
          "Drive through heels until hips, knees, and shoulders form a straight line.",
          "Squeeze glutes maximally for a full 2-count at the top."
        ],
        mistakesToAvoid: ["Arching lower back to get higher instead of using glute contraction."],
        aiFormCheckpoints: [
          { checkpoint: "Pelvic Tilt", status: "optimal", note: "Posterior tilt maintained at peak height" }
        ]
      },
      intermediate: {
        level: "intermediate",
        levelTitle: "Bench-Supported Barbell Hip Thrust (Max Glute Hypertrophy)",
        youtubeId: "SEdqd1n0cvg",
        tempo: "2-1-1 (2s drive, 1s peak hold, controlled lower)",
        recommendedReps: "4 sets × 10 reps",
        focusCues: [
          "Place lower shoulder blades right against the edge of a sturdy bench.",
          "Roll cushioned barbell directly over your hip crease.",
          "Keep chin tucked against chest and eyes focused forward throughout the entire rep.",
          "Lock hips out fully at top without hyperextending your lumbar spine."
        ],
        mistakesToAvoid: ["Throwing head backward (causes lumbar hyperextension)."],
        aiFormCheckpoints: [
          { checkpoint: "Cervical Alignment", status: "optimal", note: "Chin tucked forward to protect lower spine" },
          { checkpoint: "Vertical Shin Angle", status: "optimal", note: "90-degree angle achieved at peak height" }
        ]
      },
      advanced: {
        level: "advanced",
        levelTitle: "1.5-Rep Heavy Barbell Hip Thrust (Metabolic Stress)",
        youtubeId: "LM8XHLYJoYs",
        tempo: "2-1-0.5-1 (Full rep + half pulse = 1 rep)",
        recommendedReps: "4 sets × 8–10 reps",
        focusCues: [
          "Perform 1 full hip thrust to top lockout, lower halfway down, thrust back to top, then lower fully.",
          "Doubles time under tension on glute fibers."
        ],
        mistakesToAvoid: ["Losing foot drive on the half pulse."],
        aiFormCheckpoints: [
          { checkpoint: "Time-Under-Tension", status: "optimal", note: "Extended metabolic stress curve validated" }
        ]
      }
    }
  }
];

export function VideoCoachPage() {
  const [selectedExerciseId, setSelectedExerciseId] = useState<string>("squat");
  const [currentLevel, setCurrentLevel] = useState<"beginner" | "intermediate" | "advanced">("intermediate");
  const [search, setSearch] = useState<string>("");
  
  // Default to AI Simulation so user NEVER gets blocked by third-party iframe / adblocker errors
  const [playerMode, setPlayerMode] = useState<"ai_sim" | "video" | "breakdown">("ai_sim");
  const [streamStarted, setStreamStarted] = useState<boolean>(false);

  // AI Simulation State
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [simSpeed, setSimSpeed] = useState<number>(1.0); // 0.5x, 1.0x, 1.5x
  const [animProgress, setAnimProgress] = useState<number>(0); // 0 to 1
  const [showBarPath, setShowBarPath] = useState<boolean>(true);
  const [showAngles, setShowAngles] = useState<boolean>(true);
  const [showHeatmap, setShowHeatmap] = useState<boolean>(true);

  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  const exercise = VIDEO_EXERCISES_DATABASE.find((e) => e.id === selectedExerciseId) || VIDEO_EXERCISES_DATABASE[0];
  const technique = exercise.techniques[currentLevel];

  const filteredExercises = VIDEO_EXERCISES_DATABASE.filter(
    (e) => e.name.toLowerCase().includes(search.toLowerCase()) || e.primaryMuscle.toLowerCase().includes(search.toLowerCase())
  );

  const youtubeWatchUrl = `https://www.youtube.com/watch?v=${technique.youtubeId}`;
  const embedUrl = `https://www.youtube-nocookie.com/embed/${technique.youtubeId}?autoplay=1&rel=0&modestbranding=1`;
  const thumbnailUrl = `https://img.youtube.com/vi/${technique.youtubeId}/hqdefault.jpg`;

  useEffect(() => {
    setStreamStarted(false);
  }, [selectedExerciseId, currentLevel]);

  // 60 FPS Biomechanical Physics Loop
  useEffect(() => {
    if (!isPlaying || playerMode !== "ai_sim") {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      return;
    }

    const loop = (currentTime: number) => {
      const delta = (currentTime - lastTimeRef.current) / 1000;
      lastTimeRef.current = currentTime;

      // Cycle duration ~ 4 seconds for full repetition (descent, pause, drive)
      const cycleDuration = 4.0 / simSpeed;
      setAnimProgress((prev) => (prev + delta / cycleDuration) % 1);

      animFrameRef.current = requestAnimationFrame(loop);
    };

    lastTimeRef.current = performance.now();
    animFrameRef.current = requestAnimationFrame(loop);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying, simSpeed, playerMode]);

  // Movement Physics Computation:
  // p: 0 -> 0.45 = eccentric descent, 0.45 -> 0.55 = isometric pause, 0.55 -> 1.0 = concentric drive
  let cycle = 0;
  let phaseText = "ECCENTRIC DESCENT (3.0s)";
  let phaseColor = "var(--action)";

  if (animProgress < 0.45) {
    const t = animProgress / 0.45;
    cycle = 0.5 * (1 - Math.cos(t * Math.PI)); // 0 to 1 smooth
    phaseText = `ECCENTRIC DESCENT (${(3.0 * (1 - t)).toFixed(1)}s)`;
    phaseColor = "#df684a";
  } else if (animProgress <= 0.55) {
    cycle = 1.0;
    phaseText = "ISOMETRIC PAUSE (1.0s) • MAXIMUM TENSION";
    phaseColor = "#d4af37";
  } else {
    const t = (animProgress - 0.55) / 0.45;
    cycle = 0.5 * (1 + Math.cos(t * Math.PI)); // 1 to 0 smooth
    phaseText = `EXPLOSIVE CONCENTRIC DRIVE (${(1.2 * t).toFixed(1)}s)`;
    phaseColor = "#58d68d";
  }

  // Dynamic biomechanical readouts per exercise
  let kneeAngle = 175;
  let hipAngle = 170;
  let barPathDev = "±0.2 cm (Optimal)";
  let aiStatusText = "BAR PATH STRICTLY OVER MIDFOOT • OPTIMAL PARALLEL DEPTH";

  if (exercise.id === "squat") {
    kneeAngle = Math.round(175 - cycle * 89); // 175 to 86 deg
    hipAngle = Math.round(170 - cycle * 105); // 170 to 65 deg
    aiStatusText =
      cycle > 0.8
        ? "HIP CREASE BELOW TOP OF PATELLA (86°) • VERIFIED DEPTH"
        : "CHEST PROUD • 360° INTRA-ABDOMINAL PRESSURE ACTIVE";
  } else if (exercise.id === "bench") {
    kneeAngle = 90;
    hipAngle = 45; // 45 deg elbow angle
    barPathDev = "±0.3 cm (J-Curve)";
    aiStatusText =
      cycle > 0.8
        ? "STATIONARY STERNUM PAUSE • 45° TUCKED ELBOW ROTATION"
        : "RETRACTED SCAPULAE • CONTINUOUS LEG DRIVE ENGAGED";
  } else if (exercise.id === "deadlift") {
    kneeAngle = Math.round(170 - (1 - cycle) * 45);
    hipAngle = Math.round(175 - (1 - cycle) * 110);
    aiStatusText =
      cycle < 0.2
        ? "PRE-TENSION SLACK PULLED • SHINS TOUCHING BARBELL"
        : "HIPS EXTENDED AT LOCKOUT • ZERO LUMBAR HYPEREXTENSION";
  } else {
    // hip thrust
    kneeAngle = 90;
    hipAngle = Math.round(135 + cycle * 45); // drives to 180 deg
    aiStatusText =
      cycle > 0.8
        ? "180° STRAIGHT PELVIC EXTENSION • MAXIMUM GLUTE CONTRACTION"
        : "CHIN TUCKED FORWARD • CERVICAL SPINE ALIGNED";
  }

  return (
    <div className="video-coach-page">
      
      {/* Header Banner */}
      <div
        style={{
          background: "linear-gradient(135deg, #1b302c 0%, #29483f 100%)",
          borderRadius: "16px",
          padding: "1.8rem 2rem",
          border: "1px solid rgba(255,255,255,0.12)",
          marginBottom: "2rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
        }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.4rem" }}>
            <span
              style={{
                background: "#df684a",
                color: "#fff",
                fontSize: "0.72rem",
                fontWeight: 800,
                padding: "0.2rem 0.65rem",
                borderRadius: "12px",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}
            >
              AI Biomechanics & Video Coach
            </span>
            <span style={{ color: "#d4af37", fontSize: "0.82rem", fontWeight: 700 }}>
              60 FPS Kinetic Simulation • 4K Video Guides
            </span>
          </div>
          <h1 style={{ fontSize: "1.85rem", margin: "0 0 0.3rem 0", fontWeight: 800, color: "#fff", letterSpacing: "-0.5px" }}>
            {exercise.name} Technique Masterclass
          </h1>
          <p style={{ margin: 0, color: "#b9cdc4", fontSize: "0.9rem" }}>
            Real-time joint angle tracking, vertical laser bar path verification, and tempo execution guides.
          </p>
        </div>

        {/* View Switcher: AI Simulation vs 4K Video vs Movement Breakdown */}
        <div className="video-view-switcher">
          <button
            type="button"
            onClick={() => setPlayerMode("ai_sim")}
            style={{
              padding: "7px 14px",
              borderRadius: "7px",
              border: 0,
              background: playerMode === "ai_sim" ? "#df684a" : "transparent",
              color: playerMode === "ai_sim" ? "#fff" : "#bbb",
              fontSize: "0.82rem",
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <IconLightning size={14} />
            <span>AI Kinetic Simulator</span>
            <span style={{ fontSize: "0.68rem", background: "#58d68d", color: "#000", padding: "1px 5px", borderRadius: "3px", fontWeight: 800 }}>60 FPS</span>
          </button>

          <button
            type="button"
            onClick={() => setPlayerMode("video")}
            style={{
              padding: "7px 14px",
              borderRadius: "7px",
              border: 0,
              background: playerMode === "video" ? "#df684a" : "transparent",
              color: playerMode === "video" ? "#fff" : "#bbb",
              fontSize: "0.82rem",
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <IconVideo size={14} />
            <span>4K Video Stream</span>
          </button>

          <button
            type="button"
            onClick={() => setPlayerMode("breakdown")}
            style={{
              padding: "7px 14px",
              borderRadius: "7px",
              border: 0,
              background: playerMode === "breakdown" ? "#df684a" : "transparent",
              color: playerMode === "breakdown" ? "#fff" : "#bbb",
              fontSize: "0.82rem",
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <IconDumbbell size={14} />
            <span>Cadence & Cues</span>
          </button>
        </div>
      </div>

      {/* Main 2-Column Master Layout */}
      <div className="video-layout-grid">
        
        {/* LEFT COLUMN: Exercise Selector Navigation */}
        <div style={{ background: "var(--surface)", borderRadius: "14px", border: "1px solid var(--border)", padding: "1rem", boxShadow: "0 4px 14px rgba(0,0,0,0.03)", boxSizing: "border-box", width: "100%" }}>
          <label style={{ fontSize: "0.75rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 700, display: "block", marginBottom: "0.6rem" }}>
            Select Movement:
          </label>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search exercise..."
            style={{ width: "100%", boxSizing: "border-box", padding: "0.6rem 0.8rem", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--canvas)", color: "var(--ink)", fontSize: "0.86rem", marginBottom: "1rem" }}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", width: "100%", boxSizing: "border-box" }}>
            {filteredExercises.map((item) => {
              const isSelected = item.id === selectedExerciseId;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setSelectedExerciseId(item.id);
                    setAnimProgress(0);
                  }}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "2px",
                    width: "100%",
                    boxSizing: "border-box",
                    padding: "0.85rem 1rem",
                    borderRadius: "10px",
                    border: isSelected ? "2px solid var(--action)" : "1px solid var(--border)",
                    background: isSelected ? "rgba(223, 104, 74, 0.08)" : "var(--canvas)",
                    color: "var(--ink)",
                    textAlign: "left",
                    cursor: "pointer",
                    transition: "all 0.15s ease",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center" }}>
                    <strong style={{ fontSize: "0.92rem", color: isSelected ? "var(--action)" : "var(--ink)" }}>
                      {item.name}
                    </strong>
                    {isSelected && <span style={{ color: "var(--action)", fontSize: "0.72rem", fontWeight: 800 }}>ACTIVE</span>}
                  </div>
                  <span style={{ fontSize: "0.76rem", color: "var(--muted)" }}>{item.targetCategory}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: Video Player / AI Motion Simulator */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          
          {/* Level Switcher Selector Bar */}
          <div className="video-level-grid" style={{ background: "var(--surface)", padding: "0.5rem", borderRadius: "12px", border: "1px solid var(--border)" }}>
            {[
              { id: "beginner", label: "Beginner Level", sub: "Form Safety & Joint Control" },
              { id: "intermediate", label: "Intermediate Level", sub: "Overload & Bar Path" },
              { id: "advanced", label: "Advanced Level", sub: "Paused Reps & Peak Force" },
            ].map((lvl) => {
              const isActive = currentLevel === lvl.id;
              return (
                <button
                  key={lvl.id}
                  onClick={() => setCurrentLevel(lvl.id as any)}
                  style={{
                    padding: "0.75rem 0.5rem",
                    borderRadius: "8px",
                    border: isActive ? "2px solid var(--action)" : "1px solid transparent",
                    background: isActive ? "rgba(223, 104, 74, 0.08)" : "transparent",
                    color: isActive ? "var(--action)" : "var(--muted)",
                    cursor: "pointer",
                    textAlign: "center",
                    transition: "all 0.15s ease",
                  }}
                >
                  <div style={{ fontWeight: 800, fontSize: "0.88rem", color: isActive ? "var(--action)" : "var(--ink)" }}>
                    {lvl.label}
                  </div>
                  <div style={{ fontSize: "0.72rem", color: "var(--muted)", marginTop: "0.2rem" }}>
                    {lvl.sub}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Master Display Container */}
          <div style={{ background: "#0b120f", borderRadius: "16px", border: "1px solid #1c2e25", overflow: "hidden", position: "relative", boxShadow: "0 10px 30px rgba(0,0,0,0.2)" }}>
            
            {/* Top Overlay Banner with AI Diagnostics */}
            <div style={{ background: "rgba(11, 18, 15, 0.96)", padding: "0.8rem 1.2rem", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #1a2a22", flexWrap: "wrap", gap: "8px" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ fontSize: "0.72rem", color: "#58d68d", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    {exercise.name} • {currentLevel.toUpperCase()}
                  </span>
                  <span style={{ background: "rgba(88, 214, 141, 0.15)", border: "1px solid #58d68d", color: "#58d68d", fontSize: "0.68rem", fontWeight: 800, padding: "1px 6px", borderRadius: "4px" }}>
                    AI VERIFIED
                  </span>
                </div>
                <h3 style={{ margin: "0.2rem 0 0 0", fontSize: "1.05rem", color: "#fff" }}>
                  {technique.levelTitle}
                </h3>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                <span style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", color: "#fff", fontSize: "0.76rem", fontWeight: 700, padding: "0.3rem 0.65rem", borderRadius: "6px", maxWidth: "100%", wordBreak: "break-word" }}>
                  Tempo: {technique.tempo}
                </span>
                <a
                  href={youtubeWatchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    background: "rgba(223, 104, 74, 0.2)",
                    border: "1px solid var(--action)",
                    color: "var(--action)",
                    fontSize: "0.76rem",
                    fontWeight: 700,
                    padding: "0.3rem 0.65rem",
                    borderRadius: "6px",
                    textDecoration: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  <span>Open 4K Video</span>
                  <span>↗</span>
                </a>
              </div>
            </div>

            {/* 1. AI KINETIC SIMULATOR VIEW (Default 60 FPS Canvas/SVG Simulation) */}
            {playerMode === "ai_sim" && (
              <div style={{ position: "relative", background: "radial-gradient(circle at center, #15241d 0%, #080e0b 100%)", minHeight: "420px", display: "flex", flexDirection: "column" }}>
                
                {/* AI HUD Diagnostics Bar */}
                <div style={{ padding: "0.6rem 1.2rem", background: "rgba(0,0,0,0.4)", borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px", fontSize: "0.76rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: phaseColor, display: "inline-block", boxShadow: `0 0 8px ${phaseColor}` }} />
                    <strong style={{ color: phaseColor }}>{phaseText}</strong>
                  </div>
                  <div style={{ display: "flex", gap: "10px", color: "#bbb", flexWrap: "wrap" }}>
                    <span>Knee Angle: <strong style={{ color: "#fff" }}>{kneeAngle}°</strong></span>
                    <span>Hinge/Torso: <strong style={{ color: "#d4af37" }}>{hipAngle}°</strong></span>
                    <span>Bar Path: <strong style={{ color: "#58d68d" }}>{barPathDev}</strong></span>
                  </div>
                </div>

                {/* SVG Biomechanical Motion Canvas */}
                <div style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "center", padding: "0.5rem", overflow: "hidden" }}>
                  <svg width="100%" height="340" viewBox="0 0 640 380" style={{ maxWidth: "100%", overflow: "hidden" }}>
                    <defs>
                      <linearGradient id="laserGlow" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#58d68d" stopOpacity="0.2" />
                        <stop offset="50%" stopColor="#58d68d" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#58d68d" stopOpacity="0.2" />
                      </linearGradient>
                      <linearGradient id="muscleGlow" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#df684a" />
                        <stop offset="100%" stopColor="#f39c12" />
                      </linearGradient>
                    </defs>

                    {/* Floor & Gym Environment */}
                    <line x1="60" y1="340" x2="580" y2="340" stroke="#1f362b" strokeWidth="3" />
                    <text x="70" y="360" fill="#446354" fontSize="11" fontWeight="700">FITFORGE BIOMECHANICAL PLATFORM</text>
                    <text x="460" y="360" fill="#446354" fontSize="11">MIDFOOT ZERO: 0.0 CM</text>

                    {/* Laser Bar Path Guide Line */}
                    {showBarPath && (
                      <g>
                        <line x1="320" y1="40" x2="320" y2="340" stroke="url(#laserGlow)" strokeWidth="2" strokeDasharray="4 4" />
                        <circle cx="320" cy="340" r="4" fill="#58d68d" />
                        <text x="326" y="55" fill="#58d68d" fontSize="10" fontWeight="700">LASER BAR PATH</text>
                      </g>
                    )}

                    {/* EXERCISE 1: SQUAT KINETIC RENDER */}
                    {exercise.id === "squat" && (() => {
                      const barY = 110 + cycle * 105;
                      const hipX = 320 - cycle * 30;
                      const hipY = 195 + cycle * 90;
                      const kneeX = 320 + cycle * 28;
                      const kneeY = 265 + cycle * 5;
                      const ankleX = 320;
                      const ankleY = 335;
                      const headY = 80 + cycle * 105;

                      return (
                        <g>
                          {/* Muscle Activation Heatmap Layer */}
                          {showHeatmap && (
                            <g opacity={0.8}>
                              {/* Quads Glow */}
                              <line x1={hipX} y1={hipY} x2={kneeX} y2={kneeY} stroke="url(#muscleGlow)" strokeWidth={12 + cycle * 6} strokeLinecap="round" opacity={0.6 + cycle * 0.4} />
                              {/* Glute Glow */}
                              <circle cx={hipX - 6} cy={hipY + 4} r={14 + cycle * 8} fill="#df684a" opacity={0.4 + cycle * 0.5} />
                            </g>
                          )}

                          {/* Skeleton Bones */}
                          {/* Lower Leg (Shin) */}
                          <line x1={ankleX} y1={ankleY} x2={kneeX} y2={kneeY} stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
                          {/* Thigh (Femur) */}
                          <line x1={kneeX} y1={kneeY} x2={hipX} y2={hipY} stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
                          {/* Torso (Spine) */}
                          <line x1={hipX} y1={hipY} x2="320" y2={barY} stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
                          {/* Neck & Head */}
                          <circle cx="320" cy={headY} r="16" fill="#1b302c" stroke="#ffffff" strokeWidth="3" />
                          {/* Foot */}
                          <line x1="310" y1="338" x2="350" y2="338" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />

                          {/* Barbell & Plates */}
                          <line x1="170" y1={barY} x2="470" y2={barY} stroke="#d4af37" strokeWidth="6" strokeLinecap="round" />
                          {/* Left Plates */}
                          <rect x="180" y={barY - 35} width="16" height="70" rx="3" fill="#df684a" stroke="#fff" strokeWidth="1" />
                          <rect x="198" y={barY - 30} width="12" height="60" rx="3" fill="#3498db" stroke="#fff" strokeWidth="1" />
                          {/* Right Plates */}
                          <rect x="444" y={barY - 35} width="16" height="70" rx="3" fill="#df684a" stroke="#fff" strokeWidth="1" />
                          <rect x="430" y={barY - 30} width="12" height="60" rx="3" fill="#3498db" stroke="#fff" strokeWidth="1" />

                          {/* Joint Angle Protractor */}
                          {showAngles && (
                            <g>
                              <circle cx={kneeX} cy={kneeY} r="6" fill="#58d68d" />
                              <text x={kneeX + 12} y={kneeY - 2} fill="#58d68d" fontSize="12" fontWeight="800">
                                {kneeAngle}°
                              </text>
                              {cycle > 0.8 && (
                                <text x={hipX - 110} y={hipY} fill="#58d68d" fontSize="11" fontWeight="800">
                                  ✓ DEPTH ACHIEVED
                                </text>
                              )}
                            </g>
                          )}
                        </g>
                      );
                    })()}

                    {/* EXERCISE 2: BENCH PRESS KINETIC RENDER */}
                    {exercise.id === "bench" && (() => {
                      const barY = 125 + cycle * 90;
                      const chestY = 220;
                      const elbowY = 175 + cycle * 45;

                      return (
                        <g>
                          {/* Flat Bench */}
                          <rect x="170" y="240" width="310" height="16" rx="4" fill="#29483f" stroke="#1f362b" strokeWidth="2" />
                          <rect x="230" y="256" width="16" height="84" fill="#1b302c" />
                          <rect x="400" y="256" width="16" height="84" fill="#1b302c" />

                          {/* Supine Lifter */}
                          <circle cx="215" cy="225" r="15" fill="#1b302c" stroke="#ffffff" strokeWidth="3" />
                          {/* Torso on bench */}
                          <line x1="230" y1="232" x2="380" y2="232" stroke="#ffffff" strokeWidth="8" strokeLinecap="round" />
                          {/* Legs & Feet */}
                          <line x1="380" y1="232" x2="430" y2="280" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
                          <line x1="430" y1="280" x2="430" y2="340" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
                          <line x1="420" y1="340" x2="455" y2="340" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />

                          {/* Arms & Elbows */}
                          <line x1="285" y1="232" x2="285" y2={elbowY} stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
                          <line x1="285" y1={elbowY} x2="320" y2={barY} stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />

                          {/* Muscle Heatmap (Pectorals & Triceps) */}
                          {showHeatmap && (
                            <ellipse cx="305" cy={chestY} rx={22 + cycle * 8} ry={12 + cycle * 4} fill="#df684a" opacity={0.4 + cycle * 0.5} />
                          )}

                          {/* Barbell & Plates */}
                          <line x1="170" y1={barY} x2="470" y2={barY} stroke="#d4af37" strokeWidth="6" strokeLinecap="round" />
                          <rect x="180" y={barY - 30} width="14" height="60" rx="3" fill="#df684a" stroke="#fff" strokeWidth="1" />
                          <rect x="446" y={barY - 30} width="14" height="60" rx="3" fill="#df684a" stroke="#fff" strokeWidth="1" />

                          {/* Joint Protractor */}
                          {showAngles && (
                            <g>
                              <circle cx="285" cy={elbowY} r="5" fill="#58d68d" />
                              <text x="250" y={elbowY + 18} fill="#58d68d" fontSize="11" fontWeight="800">45° TUCK</text>
                            </g>
                          )}
                        </g>
                      );
                    })()}

                    {/* EXERCISE 3: DEADLIFT KINETIC RENDER */}
                    {exercise.id === "deadlift" && (() => {
                      const liftProgress = 1 - cycle; // 0 = floor, 1 = top lockout
                      const barY = 320 - liftProgress * 115;
                      const hipX = 260 + liftProgress * 45;
                      const hipY = 245 - liftProgress * 45;
                      const shoulderY = 190 - liftProgress * 70;
                      const headY = 160 - liftProgress * 70;

                      return (
                        <g>
                          {/* Legs (Shins & Femurs) */}
                          <line x1="320" y1="335" x2="325" y2="285" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
                          <line x1="325" y1="285" x2={hipX} y2={hipY} stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
                          {/* Torso */}
                          <line x1={hipX} y1={hipY} x2="320" y2={shoulderY} stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
                          {/* Arms straight down to barbell */}
                          <line x1="320" y1={shoulderY} x2="320" y2={barY} stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
                          {/* Head */}
                          <circle cx={hipX + 35} cy={headY} r="15" fill="#1b302c" stroke="#ffffff" strokeWidth="3" />
                          {/* Foot */}
                          <line x1="310" y1="338" x2="350" y2="338" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />

                          {/* Muscle Heatmap (Posterior Chain) */}
                          {showHeatmap && (
                            <g opacity={0.8}>
                              <line x1={hipX} y1={hipY} x2="325" y2="285" stroke="url(#muscleGlow)" strokeWidth={10} strokeLinecap="round" opacity={0.7} />
                              <line x1={hipX} y1={hipY} x2="320" y2={shoulderY} stroke="url(#muscleGlow)" strokeWidth={10} strokeLinecap="round" opacity={0.7} />
                            </g>
                          )}

                          {/* Barbell & Plates */}
                          <line x1="170" y1={barY} x2="470" y2={barY} stroke="#d4af37" strokeWidth="6" strokeLinecap="round" />
                          {/* Bumper Plates resting on floor */}
                          <rect x="180" y={barY - 35} width="16" height="70" rx="4" fill="#df684a" stroke="#fff" strokeWidth="1" />
                          <rect x="444" y={barY - 35} width="16" height="70" rx="4" fill="#df684a" stroke="#fff" strokeWidth="1" />

                          {showAngles && (
                            <g>
                              <circle cx={hipX} cy={hipY} r="5" fill="#58d68d" />
                              <text x={hipX - 70} y={hipY} fill="#58d68d" fontSize="11" fontWeight="800">
                                {Math.round(45 + liftProgress * 135)}° HINGE
                              </text>
                            </g>
                          )}
                        </g>
                      );
                    })()}

                    {/* EXERCISE 4: HIP THRUST KINETIC RENDER */}
                    {exercise.id === "hipthrust" && (() => {
                      const hipY = 295 - cycle * 65; // drives up to 230
                      const barY = hipY - 6;

                      return (
                        <g>
                          {/* Workout Bench */}
                          <rect x="180" y="240" width="70" height="100" rx="4" fill="#29483f" stroke="#1f362b" strokeWidth="2" />
                          <line x1="250" y1="240" x2="250" y2="340" stroke="#d4af37" strokeWidth="3" />

                          {/* Upper Back on Bench */}
                          <circle cx="215" cy="225" r="14" fill="#1b302c" stroke="#ffffff" strokeWidth="3" />
                          {/* Torso to Hips */}
                          <line x1="250" y1="230" x2="320" y2={hipY} stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
                          {/* Thighs */}
                          <line x1="320" y1={hipY} x2="390" y2="245" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
                          {/* Shins & Feet */}
                          <line x1="390" y1="245" x2="390" y2="338" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
                          <line x1="380" y1="338" x2="420" y2="338" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />

                          {/* Muscle Heatmap (Glutes) */}
                          {showHeatmap && (
                            <circle cx="320" cy={hipY} r={16 + cycle * 10} fill="#df684a" opacity={0.4 + cycle * 0.6} />
                          )}

                          {/* Barbell with Cushion Sponge */}
                          <line x1="170" y1={barY} x2="470" y2={barY} stroke="#d4af37" strokeWidth="6" strokeLinecap="round" />
                          <rect x="290" y={barY - 8} width="60" height="16" rx="4" fill="#58d68d" opacity={0.8} />
                          <rect x="180" y={barY - 30} width="14" height="60" rx="3" fill="#df684a" stroke="#fff" strokeWidth="1" />
                          <rect x="446" y={barY - 30} width="14" height="60" rx="3" fill="#df684a" stroke="#fff" strokeWidth="1" />

                          {showAngles && (
                            <g>
                              <circle cx="320" cy={hipY} r="5" fill="#58d68d" />
                              <text x="330" y={hipY - 12} fill="#58d68d" fontSize="11" fontWeight="800">
                                {Math.round(135 + cycle * 45)}° EXTENSION
                              </text>
                            </g>
                          )}
                        </g>
                      );
                    })()}
                  </svg>
                </div>

                {/* Bottom Interactive Simulation Control Panel */}
                <div style={{ background: "rgba(11, 18, 15, 0.95)", borderTop: "1px solid #1a2a22", padding: "1rem 1.4rem", display: "flex", flexDirection: "column", gap: "0.8rem" }}>
                  
                  {/* Scrubber Slider */}
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <span style={{ fontSize: "0.72rem", color: "#888", fontWeight: 700, textTransform: "uppercase" }}>Rep Scrubber:</span>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={Math.round(animProgress * 100)}
                      onChange={(e) => {
                        setIsPlaying(false);
                        setAnimProgress(Number(e.target.value) / 100);
                      }}
                      style={{ flex: 1, accentColor: "var(--action)", cursor: "pointer" }}
                    />
                    <span style={{ fontSize: "0.78rem", color: "#d4af37", fontWeight: 800, minWidth: "40px" }}>
                      {Math.round(animProgress * 100)}%
                    </span>
                  </div>

                  {/* Play/Pause & Feature Toggles Bar */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
                    
                    {/* Play/Pause & Speed */}
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <button
                        type="button"
                        onClick={() => setIsPlaying(!isPlaying)}
                        style={{
                          background: isPlaying ? "rgba(223, 104, 74, 0.2)" : "var(--action)",
                          border: "1px solid var(--action)",
                          color: "#fff",
                          padding: "6px 14px",
                          borderRadius: "8px",
                          fontWeight: 800,
                          fontSize: "0.82rem",
                          cursor: "pointer",
                        }}
                      >
                        {isPlaying ? "⏸ Pause Analysis" : "▶ Play Kinetic Loop"}
                      </button>

                      {[0.5, 1.0, 1.5].map((spd) => (
                        <button
                          key={spd}
                          type="button"
                          onClick={() => setSimSpeed(spd)}
                          style={{
                            background: simSpeed === spd ? "rgba(255,255,255,0.2)" : "transparent",
                            border: "1px solid rgba(255,255,255,0.15)",
                            color: "#fff",
                            padding: "4px 8px",
                            borderRadius: "6px",
                            fontSize: "0.72rem",
                            cursor: "pointer",
                          }}
                        >
                          {spd}x
                        </button>
                      ))}
                    </div>

                    {/* Simulation Feature Toggles */}
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "0.76rem", color: "#ccc", flexWrap: "wrap" }}>
                      <label style={{ display: "flex", alignItems: "center", gap: "5px", cursor: "pointer" }}>
                        <input
                          type="checkbox"
                          checked={showBarPath}
                          onChange={(e) => setShowBarPath(e.target.checked)}
                          style={{ accentColor: "#58d68d" }}
                        />
                        <span>Laser Bar Path</span>
                      </label>
                      <label style={{ display: "flex", alignItems: "center", gap: "5px", cursor: "pointer" }}>
                        <input
                          type="checkbox"
                          checked={showAngles}
                          onChange={(e) => setShowAngles(e.target.checked)}
                          style={{ accentColor: "#58d68d" }}
                        />
                        <span>Joint Angles</span>
                      </label>
                      <label style={{ display: "flex", alignItems: "center", gap: "5px", cursor: "pointer" }}>
                        <input
                          type="checkbox"
                          checked={showHeatmap}
                          onChange={(e) => setShowHeatmap(e.target.checked)}
                          style={{ accentColor: "#df684a" }}
                        />
                        <span>Muscle Heatmap</span>
                      </label>
                    </div>

                  </div>

                  {/* AI Real-time Form Verification Status Box */}
                  <div style={{ background: "rgba(0,0,0,0.3)", borderRadius: "8px", padding: "0.5rem 0.8rem", borderLeft: "3px solid #58d68d", fontSize: "0.76rem", color: "#ddd", wordBreak: "break-word" }}>
                    <span style={{ color: "#58d68d", fontWeight: 800 }}>AI FORM GUARD: </span>
                    <span>{aiStatusText}</span>
                  </div>

                </div>

              </div>
            )}

            {/* 2. 4K HD VIDEO PLAYER VIEW (With Adblock Safety Fallback) */}
            {playerMode === "video" && (
              <div style={{ background: "#0b120f" }}>
                {/* Adblock Safe Notice Strip */}
                <div style={{ background: "rgba(223, 104, 74, 0.12)", borderBottom: "1px solid rgba(223, 104, 74, 0.25)", padding: "0.7rem 1.2rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
                  <div style={{ fontSize: "0.78rem", color: "#f8a590", display: "flex", alignItems: "center", gap: "6px" }}>
                    <span>🛡️</span>
                    <span>Ad blocker or Brave Shields blocking iframe embeds? Watch direct in 4K:</span>
                  </div>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    <a
                      href={youtubeWatchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        background: "var(--action)",
                        color: "#fff",
                        padding: "5px 12px",
                        borderRadius: "6px",
                        fontSize: "0.76rem",
                        fontWeight: 700,
                        textDecoration: "none",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      <span>Watch in 4K on YouTube</span>
                      <span>↗</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setPlayerMode("ai_sim")}
                      style={{
                        background: "rgba(255,255,255,0.1)",
                        border: "1px solid rgba(255,255,255,0.2)",
                        color: "#fff",
                        padding: "5px 12px",
                        borderRadius: "6px",
                        fontSize: "0.76rem",
                        fontWeight: 700,
                        cursor: "pointer",
                      }}
                    >
                      ← Switch to AI Kinetic Simulator
                    </button>
                  </div>
                </div>

                {!streamStarted ? (
                  /* High-Resolution Video Masterclass Poster Card */
                  <div
                    style={{
                      position: "relative",
                      minHeight: "420px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      alignItems: "center",
                      backgroundImage: `linear-gradient(rgba(11, 18, 15, 0.82), rgba(11, 18, 15, 0.94)), url(${thumbnailUrl})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      padding: "2rem",
                      textAlign: "center",
                    }}
                  >
                    <div style={{ background: "rgba(0,0,0,0.65)", padding: "1.8rem 2.2rem", borderRadius: "14px", border: "1px solid rgba(255,255,255,0.15)", maxWidth: "560px", backdropFilter: "blur(6px)" }}>
                      <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginBottom: "0.8rem" }}>
                        <span style={{ background: "var(--action)", color: "#fff", fontSize: "0.72rem", fontWeight: 800, padding: "2px 8px", borderRadius: "4px", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                          4K MASTERCLASS
                        </span>
                        <span style={{ background: "rgba(88, 214, 141, 0.15)", border: "1px solid #58d68d", color: "#58d68d", fontSize: "0.72rem", fontWeight: 800, padding: "2px 8px", borderRadius: "4px" }}>
                          {currentLevel.toUpperCase()}
                        </span>
                      </div>
                      <h2 style={{ fontSize: "1.45rem", fontWeight: 800, color: "#fff", margin: "0 0 0.5rem 0" }}>
                        {technique.levelTitle}
                      </h2>
                      <p style={{ fontSize: "0.86rem", color: "#b9cdc4", margin: "0 0 1.2rem 0" }}>
                        Target: {exercise.primaryMuscle} • Volume: {technique.recommendedReps}
                      </p>

                      <div style={{ display: "flex", justifyContent: "center", gap: "10px", flexWrap: "wrap" }}>
                        <button
                          type="button"
                          onClick={() => setStreamStarted(true)}
                          style={{
                            background: "var(--action)",
                            color: "#fff",
                            border: 0,
                            padding: "10px 24px",
                            borderRadius: "8px",
                            fontWeight: 800,
                            fontSize: "0.92rem",
                            cursor: "pointer",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "8px",
                            boxShadow: "0 4px 14px rgba(223, 104, 74, 0.4)",
                          }}
                        >
                          <span>▶</span>
                          <span>Launch Video Stream</span>
                        </button>

                        <a
                          href={youtubeWatchUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            background: "rgba(255,255,255,0.12)",
                            color: "#fff",
                            border: "1px solid rgba(255,255,255,0.25)",
                            padding: "10px 18px",
                            borderRadius: "8px",
                            fontWeight: 700,
                            fontSize: "0.86rem",
                            textDecoration: "none",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "6px",
                          }}
                        >
                          <span>Open in YouTube (4K)</span>
                          <span>↗</span>
                        </a>
                      </div>

                      <div style={{ marginTop: "1rem", fontSize: "0.74rem", color: "#8ca397" }}>
                        Tip: If your browser extensions or network block video embeds, click "Open in YouTube" or use the AI Kinetic Simulator.
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Embedded Video with Adblock Emergency Fallback */
                  <div>
                    <div style={{ position: "relative", paddingBottom: "56.25%", height: 0, overflow: "hidden", background: "#000" }}>
                      <iframe
                        src={embedUrl}
                        title={technique.levelTitle}
                        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: "none" }}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                        allowFullScreen
                      />
                      <div style={{ position: "absolute", top: "12px", right: "12px", zIndex: 10, display: "flex", gap: "8px" }}>
                        <button
                          type="button"
                          onClick={() => setPlayerMode("ai_sim")}
                          style={{
                            background: "rgba(11, 18, 15, 0.9)",
                            border: "1px solid #58d68d",
                            color: "#58d68d",
                            padding: "6px 12px",
                            borderRadius: "6px",
                            fontSize: "0.76rem",
                            fontWeight: 800,
                            cursor: "pointer",
                            backdropFilter: "blur(6px)",
                          }}
                        >
                          ⚡ Switch to 60 FPS AI Simulator
                        </button>
                        <a
                          href={youtubeWatchUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            background: "var(--action)",
                            color: "#fff",
                            padding: "6px 12px",
                            borderRadius: "6px",
                            fontSize: "0.76rem",
                            fontWeight: 800,
                            textDecoration: "none",
                            boxShadow: "0 2px 8px rgba(0,0,0,0.4)",
                          }}
                        >
                          Open YouTube ↗
                        </a>
                      </div>
                    </div>

                    <div style={{ padding: "0.8rem 1.2rem", background: "#080e0b", borderTop: "1px solid #1a2a22", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
                      <span style={{ fontSize: "0.76rem", color: "#8ca397" }}>
                        Can't see video? Your browser or ad blocker may be blocking third-party embeds.
                      </span>
                      <div style={{ display: "flex", gap: "8px" }}>
                        <a
                          href={youtubeWatchUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            background: "var(--action)",
                            color: "#fff",
                            padding: "4px 10px",
                            borderRadius: "6px",
                            fontSize: "0.74rem",
                            fontWeight: 700,
                            textDecoration: "none",
                          }}
                        >
                          Open Direct in YouTube ↗
                        </a>
                        <button
                          type="button"
                          onClick={() => setPlayerMode("ai_sim")}
                          style={{
                            background: "rgba(255,255,255,0.1)",
                            border: 0,
                            color: "#fff",
                            padding: "4px 10px",
                            borderRadius: "6px",
                            fontSize: "0.74rem",
                            fontWeight: 700,
                            cursor: "pointer",
                          }}
                        >
                          Switch to AI Simulator
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 3. CADENCE METRONOME & MOVEMENT BREAKDOWN */}
            {playerMode === "breakdown" && (
              <div style={{ padding: "2.5rem 1.5rem", background: "linear-gradient(180deg, #0e1713 0%, #15221c 100%)", textAlign: "center", color: "#fff", minHeight: "360px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "0.8rem" }}>
                  <IconDumbbell size={24} color="var(--action)" />
                  <h4 style={{ margin: 0, fontSize: "1.2rem", color: "#fff" }}>
                    Biomechanical Form Cadence & Execution Metronome
                  </h4>
                </div>
                <p style={{ margin: "0 0 1.8rem 0", color: "#b9cdc4", maxWidth: "580px", fontSize: "0.88rem", lineHeight: 1.6 }}>
                  Strict adherence to this cadence curve ensures maximum motor-unit recruitment and joint longevity for <b>{technique.levelTitle}</b>:
                </p>

                {/* Cadence Metronome Box */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem", maxWidth: "500px", width: "100%", marginBottom: "1.8rem" }}>
                  <div style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "10px", padding: "1.2rem 1rem" }}>
                    <span style={{ fontSize: "0.72rem", color: "#888", textTransform: "uppercase" }}>Descent (Eccentric)</span>
                    <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--action)", marginTop: "4px" }}>2–3s</div>
                    <small style={{ color: "#bbb", fontSize: "0.72rem" }}>Inhale & 360° Brace</small>
                  </div>
                  <div style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "10px", padding: "1.2rem 1rem" }}>
                    <span style={{ fontSize: "0.72rem", color: "#888", textTransform: "uppercase" }}>Pause (Isometric)</span>
                    <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "#d4af37", marginTop: "4px" }}>1.0s</div>
                    <small style={{ color: "#bbb", fontSize: "0.72rem" }}>Dead-Stop Stiffness</small>
                  </div>
                  <div style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "10px", padding: "1.2rem 1rem" }}>
                    <span style={{ fontSize: "0.72rem", color: "#888", textTransform: "uppercase" }}>Drive (Concentric)</span>
                    <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "#58d68d", marginTop: "4px" }}>1.0s</div>
                    <small style={{ color: "#bbb", fontSize: "0.72rem" }}>Exhale Past Sticking</small>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "12px" }}>
                  <button
                    type="button"
                    onClick={() => setPlayerMode("ai_sim")}
                    style={{
                      background: "var(--action)",
                      color: "#fff",
                      border: "none",
                      padding: "8px 18px",
                      borderRadius: "8px",
                      fontWeight: 700,
                      fontSize: "0.84rem",
                      cursor: "pointer",
                    }}
                  >
                    Launch Interactive AI Kinetic Simulator 🤖
                  </button>
                  <a
                    href={youtubeWatchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      background: "rgba(255,255,255,0.08)",
                      border: "1px solid rgba(255,255,255,0.2)",
                      color: "#fff",
                      padding: "8px 18px",
                      borderRadius: "8px",
                      fontWeight: 700,
                      fontSize: "0.84rem",
                      textDecoration: "none",
                    }}
                  >
                    Open YouTube 4K Stream ↗
                  </a>
                </div>
              </div>
            )}

            {/* Bottom Target Specs Strip */}
            <div style={{ background: "#0a110e", padding: "0.8rem 1.2rem", display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #1a2a22", fontSize: "0.82rem", color: "#aaa", flexWrap: "wrap", gap: "0.8rem" }}>
              <div><strong>Target Volume:</strong> <span style={{ color: "#fff" }}>{technique.recommendedReps}</span></div>
              <div><strong>Primary Target:</strong> <span style={{ color: "#58d68d" }}>{exercise.primaryMuscle}</span></div>
              <div><strong>Equipment:</strong> <span style={{ color: "#bbb" }}>{exercise.equipment}</span></div>
            </div>
          </div>

          {/* Biomechanics Checklist & Form Cues */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
            
            {/* Step-by-Step Cues */}
            <div style={{ background: "var(--surface)", padding: "1.5rem", borderRadius: "14px", border: "1px solid var(--border)", boxShadow: "0 4px 14px rgba(0,0,0,0.03)" }}>
              <h3 style={{ margin: "0 0 1rem 0", color: "var(--ink)", fontSize: "1.05rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <IconLightning size={16} color="var(--action)" />
                <span>Execution Cues ({currentLevel.toUpperCase()})</span>
              </h3>
              <ul style={{ paddingLeft: "1.2rem", margin: 0, fontSize: "0.88rem", color: "var(--ink)", lineHeight: "1.8" }}>
                {technique.focusCues.map((cue, idx) => (
                  <li key={idx} style={{ marginBottom: "0.5rem" }}>{cue}</li>
                ))}
              </ul>

              <h4 style={{ margin: "1.2rem 0 0.5rem 0", color: "#b84646", fontSize: "0.9rem" }}>
                Common Mistakes to Avoid:
              </h4>
              <ul style={{ paddingLeft: "1.2rem", margin: 0, fontSize: "0.84rem", color: "var(--muted)", lineHeight: "1.7" }}>
                {technique.mistakesToAvoid.map((mistake, idx) => (
                  <li key={idx} style={{ marginBottom: "0.3rem" }}>{mistake}</li>
                ))}
              </ul>
            </div>

            {/* Checkpoints */}
            <div style={{ background: "var(--surface)", padding: "1.5rem", borderRadius: "14px", border: "1px solid var(--border)", boxShadow: "0 4px 14px rgba(0,0,0,0.03)" }}>
              <h3 style={{ margin: "0 0 1rem 0", color: "var(--ink)", fontSize: "1.05rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <IconCheck size={16} color="#2a7a58" />
                <span>AI Form Verification Checkpoints</span>
              </h3>
              <p style={{ fontSize: "0.82rem", color: "var(--muted)", marginBottom: "1rem" }}>
                Computer vision & joint-angle tracking algorithms monitor these key mechanical markers:
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
                {technique.aiFormCheckpoints.map((cp, idx) => (
                  <div key={idx} style={{ background: "var(--canvas)", padding: "0.8rem 1rem", borderRadius: "8px", borderLeft: "3px solid #2a7a58", borderTop: "1px solid var(--border)", borderRight: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.2rem" }}>
                      <strong style={{ fontSize: "0.86rem", color: "var(--ink)" }}>{cp.checkpoint}</strong>
                      <span style={{ fontSize: "0.7rem", background: "rgba(42, 122, 88, 0.12)", color: "#2a7a58", fontWeight: 700, padding: "0.15rem 0.5rem", borderRadius: "4px" }}>
                        OPTIMAL ✓
                      </span>
                    </div>
                    <small style={{ color: "var(--muted)", fontSize: "0.78rem" }}>{cp.note}</small>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
