import { useState } from "react";
import { PageHeading } from "../../components/common/PageHeading.js";

interface CycleData {
  phase: string;
  badgeColor: string;
  energy: string;
  hormones: string;
  workouts: {
    title: string;
    description: string;
    exercises: string[];
    avoid: string[];
  };
  nutrition: {
    title: string;
    foods: string[];
    antiCrampTip: string;
  };
}

const CYCLE_PHASES_DATA: Record<string, CycleData> = {
  menstrual: {
    phase: "Menstrual Phase (Day 1 – 5)",
    badgeColor: "#e63946",
    energy: "Low / Restorative",
    hormones: "Estrogen and Progesterone at baseline. Uterine lining shedding.",
    workouts: {
      title: "Gentle Movement & Pelvic Relief",
      description: "Avoid heavy spinal compression or intense PR attempts. Focus on oxygen flow and reducing cramping.",
      exercises: ["Yin Yoga & Deep Pelvic Breathing", "Cat-Cow & Child's Pose (Balasana)", "20-Minute Leisure Walk in Sun", "Gentle Hamstring & Hip Stretches"],
      avoid: ["Heavy Barbell Deadlifts", "Max-Effort HIIT", "Inverted Postures"]
    },
    nutrition: {
      title: "Iron Replenishment & Anti-Cramp Warmth",
      foods: [
        "Palak Dal or Methi Paratha (Restores lost blood iron)",
        "Warm Ginger & Cinnamon Tea (Natural prostaglandin blocker to ease cramps)",
        "Haldi Doodh (Turmeric Milk) with black pepper before bedtime",
        "Dark Chocolate (70%+ cacao for cramp-fighting Magnesium)"
      ],
      antiCrampTip: "Place a hot water pack on the lower abdomen for 15 minutes before bed and sip warm fluids."
    }
  },
  follicular: {
    phase: "Follicular Phase (Day 6 – 14)",
    badgeColor: "#2a9d8f",
    energy: "High & Rapidly Rising",
    hormones: "Estrogen is climbing. High insulin sensitivity and faster recovery between sets.",
    workouts: {
      title: "Strength PRs & Progressive Overload",
      description: "Your body is primed for maximal strength adaptation. Lift heavy and learn new technical movements.",
      exercises: ["Heavy Barbell Back Squats", "Barbell Hip Thrusts (Glute Hypertrophy)", "Pull-Ups & Lat Pulldowns", "Dumbbell Shoulder Presses"],
      avoid: ["Under-eating protein after demanding sessions"]
    },
    nutrition: {
      title: "Lean Protein & Collagen Support",
      foods: [
        "Paneer Bhurji with 2 Rotis (High bio-available protein)",
        "Sprouted Moong Salad with Lemon & Cucumber",
        "Boiled Eggs or Tofu Stir-Fry",
        "Amla or Oranges (Vitamin C accelerates connective tissue repair)"
      ],
      antiCrampTip: "No cramps in this phase! Take advantage of natural estrogen stamina to hit personal records."
    }
  },
  ovulatory: {
    phase: "Ovulatory Phase (Day 15 – 17)",
    badgeColor: "#e76f51",
    energy: "Peak Power & Endurance",
    hormones: "Luteinizing Hormone (LH) and Estrogen surge. Slight peak in free testosterone.",
    workouts: {
      title: "Max Power & High-Energy Circuits",
      description: "Hit your highest weights and high-intensity conditioning. Warm up thoroughly as joints are more supple.",
      exercises: ["Romanian Deadlifts (RDLs)", "Incline Dumbbell Bench Press", "Plyometric Box Jumps", "Kettlebell Swings"],
      avoid: ["Skipping warm-up (ligament laxity is slightly higher)"]
    },
    nutrition: {
      title: "Fiber & Plant-Dense Fuel",
      foods: [
        "Soya Chunks Curry with Basmati Rice",
        "Rajma (Kidney Beans) with Jeera Rice",
        "Pumpkin & Sunflower Seeds (Zinc support for hormonal transitions)",
        "Fresh Mint Chaas (Buttermilk) for internal cooling"
      ],
      antiCrampTip: "Body temperature runs slightly higher; stay hydrated with coconut water or lime water."
    }
  },
  luteal: {
    phase: "Luteal Phase (Day 18 – 28)",
    badgeColor: "#9b5de5",
    energy: "Moderate to Pre-Menstrual Slowing",
    hormones: "Progesterone dominates. Basal metabolic rate increases by 100–200 kcal/day.",
    workouts: {
      title: "Controlled Hypertrophy & Deload",
      description: "Maintain movement quality with moderate weights. Switch from free-weight grinds to cable machines and Pilates.",
      exercises: ["Cable Glute Kickbacks", "Dumbbell Lateral Raises", "Mat Pilates & Core Sculpting", "Incline Treadmill Walking"],
      avoid: ["Exhausting 1RM attempts when feeling PMS fatigue"]
    },
    nutrition: {
      title: "Magnesium & Craving Regulation",
      foods: [
        "Roasted Chana (Bengal Gram) for sustained low-GI energy",
        "Banana with 1 tbsp Peanut Butter (Potassium prevents water retention)",
        "Sweet Potatoes (Shakarkandi) to curb natural pre-period sweet cravings",
        "Curd with roasted cumin to aid pre-menstrual digestion"
      ],
      antiCrampTip: "Avoid salty junk food to prevent bloating. Drink Chamomile tea to ease PMS anxiety."
    }
  }
};

export function CycleSyncPage() {
  const [cycleDay, setCycleDay] = useState(3);

  const getPhaseKey = (day: number) => {
    if (day <= 5) return "menstrual";
    if (day <= 14) return "follicular";
    if (day <= 17) return "ovulatory";
    return "luteal";
  };

  const currentPhase = CYCLE_PHASES_DATA[getPhaseKey(cycleDay)];

  return (
    <div className="cycle-sync-page" style={{ padding: "1.5rem", maxWidth: "1000px", margin: "0 auto" }}>
      <PageHeading
        eyebrow="FEMALE HEALTH & BIO-HARMONY"
        title="Cycle-Synced Workouts & Desi Nutrition"
        description="Sync your training intensity and Indian nutrition with your natural 28-day hormonal rhythm to reduce pain, eliminate PMS fatigue, and maximize strength."
      />

      {/* Cycle Day Slider Card */}
      <div style={{ background: "var(--surface)", padding: "1.5rem", borderRadius: "14px", border: "1px solid var(--border)", marginBottom: "1.5rem", boxShadow: "0 4px 14px rgba(0,0,0,0.03)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
          <span style={{ fontSize: "1.1rem", fontWeight: 600, color: "var(--ink)" }}>Select Current Cycle Day:</span>
          <span style={{ fontSize: "1.4rem", fontWeight: 700, color: currentPhase.badgeColor, background: "rgba(223, 104, 74, 0.1)", padding: "0.2rem 0.8rem", borderRadius: "8px", border: `1px solid ${currentPhase.badgeColor}` }}>
            Day {cycleDay} of 28
          </span>
        </div>

        <input
          type="range"
          min="1"
          max="28"
          value={cycleDay}
          onChange={(e) => setCycleDay(Number(e.target.value))}
          style={{ width: "100%", accentColor: currentPhase.badgeColor, cursor: "pointer", height: "8px" }}
        />

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", color: "var(--muted)", marginTop: "0.5rem" }}>
          <span>Day 1 (Period starts)</span>
          <span>Day 7 (Strength build)</span>
          <span>Day 16 (Peak power)</span>
          <span>Day 28 (Deload / PMS)</span>
        </div>
      </div>

      {/* Phase Banner */}
      <div style={{ background: `linear-gradient(135deg, ${currentPhase.badgeColor}18, var(--surface))`, borderLeft: `5px solid ${currentPhase.badgeColor}`, padding: "1.2rem", borderRadius: "10px", marginBottom: "1.5rem", border: "1px solid var(--border)", borderLeftWidth: "5px" }}>
        <h2 style={{ margin: "0 0 0.5rem 0", color: currentPhase.badgeColor, fontSize: "1.3rem" }}>
          {currentPhase.phase}
        </h2>
        <p style={{ margin: "0 0 0.5rem 0", fontSize: "0.95rem", color: "var(--ink)" }}><strong>Hormonal Status:</strong> {currentPhase.hormones}</p>
        <p style={{ margin: 0, fontSize: "0.95rem", color: "var(--ink)" }}><strong>Natural Energy Level:</strong> <span style={{ color: currentPhase.badgeColor, fontWeight: 700 }}>{currentPhase.energy}</span></p>
      </div>

      {/* Workouts & Nutrition 2-Column Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "1.5rem", marginBottom: "1.5rem" }}>
        {/* Workout Plan Card */}
        <div style={{ background: "var(--surface)", padding: "1.5rem", borderRadius: "14px", border: "1px solid var(--border)", boxShadow: "0 4px 14px rgba(0,0,0,0.03)" }}>
          <h3 style={{ margin: "0 0 0.5rem 0", display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--action)" }}>
            🏋️‍♀️ {currentPhase.workouts.title}
          </h3>
          <p style={{ fontSize: "0.9rem", color: "var(--muted)", marginBottom: "1rem" }}>{currentPhase.workouts.description}</p>

          <h4 style={{ fontSize: "0.95rem", margin: "1rem 0 0.5rem 0", color: "var(--ink)" }}>Recommended Movements:</h4>
          <ul style={{ paddingLeft: "1.2rem", margin: 0, fontSize: "0.9rem", color: "var(--ink)", lineHeight: "1.6" }}>
            {currentPhase.workouts.exercises.map((ex, idx) => (
              <li key={idx} style={{ marginBottom: "0.3rem" }}>{ex}</li>
            ))}
          </ul>

          <h4 style={{ fontSize: "0.95rem", margin: "1rem 0 0.5rem 0", color: "var(--danger)" }}>Exercises to Avoid / Modify:</h4>
          <ul style={{ paddingLeft: "1.2rem", margin: 0, fontSize: "0.9rem", color: "var(--muted)", lineHeight: "1.6" }}>
            {currentPhase.workouts.avoid.map((ex, idx) => (
              <li key={idx} style={{ marginBottom: "0.3rem" }}>{ex}</li>
            ))}
          </ul>
        </div>

        {/* Nutrition Card */}
        <div style={{ background: "var(--surface)", padding: "1.5rem", borderRadius: "14px", border: "1px solid var(--border)", boxShadow: "0 4px 14px rgba(0,0,0,0.03)" }}>
          <h3 style={{ margin: "0 0 0.5rem 0", display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--positive)" }}>
            🥗 {currentPhase.nutrition.title}
          </h3>
          <p style={{ fontSize: "0.9rem", color: "var(--muted)", marginBottom: "1rem" }}>Traditional Desi food combinations crafted for hormonal comfort:</p>

          <ul style={{ paddingLeft: "1.2rem", margin: 0, fontSize: "0.9rem", color: "var(--ink)", lineHeight: "1.6" }}>
            {currentPhase.nutrition.foods.map((food, idx) => (
              <li key={idx} style={{ marginBottom: "0.5rem" }}>{food}</li>
            ))}
          </ul>

          <div style={{ background: "var(--canvas)", border: "1px solid var(--border)", borderRadius: "8px", padding: "0.8rem", marginTop: "1rem" }}>
            <strong style={{ color: "var(--action)", fontSize: "0.85rem", display: "block", marginBottom: "0.3rem" }}>💡 Cramp & Wellness Tip:</strong>
            <p style={{ margin: 0, fontSize: "0.85rem", color: "var(--muted)" }}>{currentPhase.nutrition.antiCrampTip}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
