import { useState } from "react";
import { PageHeading } from "../../components/common/PageHeading.js";

export function PersonalizedPlanPage() {
  const [gender, setGender] = useState<"male" | "female">("male");
  const [goal, setGoal] = useState<string>("muscle_gain");
  const [diet, setDiet] = useState<"vegetarian" | "non_vegetarian">("vegetarian");
  const [calories, setCalories] = useState<number>(2200);
  const [isGenerated, setIsGenerated] = useState<boolean>(true);

  const handleGenerate = () => {
    setIsGenerated(true);
  };

  return (
    <div className="personalized-plan-page" style={{ padding: "1.5rem", maxWidth: "1200px", margin: "0 auto", color: "var(--ink)" }}>
      <PageHeading
        eyebrow="BIO-MECHANICS & DIET ADAPTATION"
        title="Personalized Training & Desi Meal Split"
        description="Engineered specifically for your biological structure and Indian dietary preferences. Generates customized weekly training splits and high-protein meal plans."
      />

      {/* Generator Controls Card */}
      <div style={{ background: "var(--surface)", borderRadius: "14px", border: "1px solid var(--border)", padding: "1.8rem", marginBottom: "2rem", boxShadow: "0 4px 14px rgba(0,0,0,0.03)" }}>
        <h3 style={{ margin: "0 0 1.2rem 0", color: "var(--action)", fontSize: "1.1rem" }}>Configure Your Biological Profile & Goals:</h3>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.2rem", marginBottom: "1.5rem" }}>
          
          {/* Gender */}
          <div>
            <label style={{ fontSize: "0.85rem", color: "var(--muted)", fontWeight: 600, display: "block", marginBottom: "0.4rem" }}>Gender / Body Mechanics:</label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" }}>
              <button
                type="button"
                onClick={() => setGender("male")}
                style={{
                  padding: "0.75rem",
                  borderRadius: "6px",
                  border: gender === "male" ? "2px solid var(--action)" : "1px solid var(--border)",
                  background: gender === "male" ? "rgba(223, 104, 74, 0.12)" : "var(--canvas)",
                  color: gender === "male" ? "var(--action)" : "var(--muted)",
                  cursor: "pointer",
                  fontWeight: 700
                }}
              >
                ♂ Male / Boy
              </button>
              <button
                type="button"
                onClick={() => setGender("female")}
                style={{
                  padding: "0.75rem",
                  borderRadius: "6px",
                  border: gender === "female" ? "2px solid #e76f51" : "1px solid var(--border)",
                  background: gender === "female" ? "rgba(231,111,81,0.15)" : "var(--canvas)",
                  color: gender === "female" ? "#e76f51" : "var(--muted)",
                  cursor: "pointer",
                  fontWeight: 700
                }}
              >
                ♀ Female / Girl
              </button>
            </div>
          </div>

          {/* Fitness Goal */}
          <div>
            <label style={{ fontSize: "0.85rem", color: "var(--muted)", fontWeight: 600, display: "block", marginBottom: "0.4rem" }}>Target Fitness Goal:</label>
            <select
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              style={{ width: "100%", padding: "0.75rem", borderRadius: "6px", border: "1px solid var(--border)", background: "var(--canvas)", color: "var(--ink)", fontSize: "0.95rem" }}
            >
              <option value="muscle_gain">Muscle Building / Hypertrophy</option>
              <option value="fat_loss">Fat Loss & Muscle Toning</option>
              <option value="strength">Strength & Powerlifting (1RM focus)</option>
              <option value="general_fitness">General Health & Athletic Stamina</option>
            </select>
          </div>

          {/* Diet Preference */}
          <div>
            <label style={{ fontSize: "0.85rem", color: "var(--muted)", fontWeight: 600, display: "block", marginBottom: "0.4rem" }}>Dietary Preference:</label>
            <select
              value={diet}
              onChange={(e) => setDiet(e.target.value as any)}
              style={{ width: "100%", padding: "0.75rem", borderRadius: "6px", border: "1px solid var(--border)", background: "var(--canvas)", color: "var(--ink)", fontSize: "0.95rem" }}
            >
              <option value="vegetarian">High-Protein Indian Vegetarian (Paneer, Dal, Soya)</option>
              <option value="non_vegetarian">Indian Non-Vegetarian (Eggs, Chicken, Fish)</option>
            </select>
          </div>

          {/* Daily Calories */}
          <div>
            <label style={{ fontSize: "0.85rem", color: "var(--muted)", fontWeight: 600, display: "block", marginBottom: "0.4rem" }}>
              Target Calories: <strong style={{ color: "var(--action)" }}>{calories} kcal</strong>
            </label>
            <input
              type="range"
              min="1400"
              max="3200"
              step="50"
              value={calories}
              onChange={(e) => setCalories(Number(e.target.value))}
              style={{ width: "100%", accentColor: "var(--action)", cursor: "pointer", height: "8px", marginTop: "0.5rem" }}
            />
          </div>

        </div>

        <button
          type="button"
          onClick={handleGenerate}
          style={{ width: "100%", padding: "0.95rem", borderRadius: "8px", border: "none", background: "var(--action)", color: "#fff", fontWeight: 800, fontSize: "1rem", cursor: "pointer", boxShadow: "0 4px 14px rgba(223, 104, 74, 0.3)" }}
        >
          ⚡ Generate AI Personalized Plan
        </button>
      </div>

      {isGenerated && (
        <>
          {/* SECTION 1: WORKOUT PLAN */}
          <div style={{ background: "var(--surface)", borderRadius: "14px", border: "1px solid var(--border)", padding: "1.8rem", marginBottom: "2rem", boxShadow: "0 4px 14px rgba(0,0,0,0.03)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem", flexWrap: "wrap", gap: "0.8rem" }}>
              <div>
                <span style={{ fontSize: "0.8rem", color: gender === "female" ? "#e76f51" : "var(--action)", textTransform: "uppercase", fontWeight: 700 }}>
                  {gender === "female" ? "♀ Female Biomechanics Engine" : "♂ Male Hypertrophy Engine"}
                </span>
                <h3 style={{ margin: "0.3rem 0", color: "var(--ink)", fontSize: "1.4rem" }}>
                  {gender === "female" ? "Glute-Core & Toned Upper Body 4-Day Split" : "V-Taper Push-Pull-Legs 5-Day Hypertrophy Split"}
                </h3>
              </div>

              <div style={{ background: "var(--canvas)", padding: "0.5rem 1rem", borderRadius: "8px", fontSize: "0.85rem", color: "var(--muted)", border: "1px solid var(--border)" }}>
                Rest Periods: <strong style={{ color: "var(--action)" }}>{gender === "female" ? "60–75 seconds" : "90–120 seconds"}</strong>
              </div>
            </div>

            <p style={{ fontSize: "0.9rem", color: "var(--muted)", marginBottom: "1.5rem" }}>
              {gender === "female"
                ? "💡 Female structural adaptation: Accommodates pelvic Q-angle with safe hip-hinge mechanics and 2:1 glute-to-quad volume. Higher volume capacity allows shorter rest."
                : "💡 Male structural adaptation: Optimized for mechanical tension on compound movements (Squat, Bench, Row) to build broad shoulders, thick lats, and chest."}
            </p>

            {/* Days Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.2rem" }}>
              {gender === "female" ? (
                <>
                  <div style={{ background: "var(--canvas)", borderRadius: "8px", border: "1px solid var(--border)", padding: "1.2rem" }}>
                    <h4 style={{ color: "#e76f51", margin: "0 0 0.8rem 0" }}>Day 1: Glute Hypertrophy & Pelvic Stability</h4>
                    <ul style={{ paddingLeft: "1.2rem", margin: 0, fontSize: "0.9rem", color: "var(--ink)", lineHeight: "1.8" }}>
                      <li>Barbell Hip Thrust — <strong>4 sets × 10-12 reps</strong></li>
                      <li>Dumbbell Romanian Deadlift (RDL) — <strong>3 sets × 12 reps</strong></li>
                      <li>Bulgarian Split Squats — <strong>3 sets × 10 reps/leg</strong></li>
                      <li>Cable Kickbacks — <strong>3 sets × 15 reps</strong></li>
                    </ul>
                  </div>

                  <div style={{ background: "var(--canvas)", borderRadius: "8px", border: "1px solid var(--border)", padding: "1.2rem" }}>
                    <h4 style={{ color: "#e76f51", margin: "0 0 0.8rem 0" }}>Day 2: Posture & Upper-Body Tone</h4>
                    <ul style={{ paddingLeft: "1.2rem", margin: 0, fontSize: "0.9rem", color: "var(--ink)", lineHeight: "1.8" }}>
                      <li>Wide-Grip Lat Pulldown — <strong>3 sets × 12 reps</strong></li>
                      <li>Seated Dumbbell Shoulder Press — <strong>3 sets × 10 reps</strong></li>
                      <li>Face Pulls (Posture & Rear Delts) — <strong>3 sets × 15 reps</strong></li>
                      <li>Plank with Shoulder Taps — <strong>3 sets × 45 secs</strong></li>
                    </ul>
                  </div>

                  <div style={{ background: "var(--canvas)", borderRadius: "8px", border: "1px solid var(--border)", padding: "1.2rem" }}>
                    <h4 style={{ color: "#e76f51", margin: "0 0 0.8rem 0" }}>Day 3: Quad Shaping & Core Endurance</h4>
                    <ul style={{ paddingLeft: "1.2rem", margin: 0, fontSize: "0.9rem", color: "var(--ink)", lineHeight: "1.8" }}>
                      <li>Goblet Squats — <strong>4 sets × 12 reps</strong></li>
                      <li>Walking Dumbbell Lunges — <strong>3 sets × 12 steps</strong></li>
                      <li>Standing Calf Raises — <strong>3 sets × 15 reps</strong></li>
                      <li>Hanging Knee Tucks — <strong>3 sets × 15 reps</strong></li>
                    </ul>
                  </div>
                </>
              ) : (
                <>
                  <div style={{ background: "var(--canvas)", borderRadius: "8px", border: "1px solid var(--border)", padding: "1.2rem" }}>
                    <h4 style={{ color: "var(--action)", margin: "0 0 0.8rem 0" }}>Day 1: Chest & Triceps (Push Heavy)</h4>
                    <ul style={{ paddingLeft: "1.2rem", margin: 0, fontSize: "0.9rem", color: "var(--ink)", lineHeight: "1.8" }}>
                      <li>Barbell Flat Bench Press — <strong>4 sets × 6-8 reps (120s rest)</strong></li>
                      <li>Incline Dumbbell Press — <strong>3 sets × 8-10 reps</strong></li>
                      <li>Cable Chest Flyes — <strong>3 sets × 12 reps</strong></li>
                      <li>Rope Tricep Pushdowns — <strong>3 sets × 12 reps</strong></li>
                    </ul>
                  </div>

                  <div style={{ background: "var(--canvas)", borderRadius: "8px", border: "1px solid var(--border)", padding: "1.2rem" }}>
                    <h4 style={{ color: "var(--action)", margin: "0 0 0.8rem 0" }}>Day 2: Back & Biceps (Pull / V-Taper)</h4>
                    <ul style={{ paddingLeft: "1.2rem", margin: 0, fontSize: "0.9rem", color: "var(--ink)", lineHeight: "1.8" }}>
                      <li>Barbell Bent-Over Row — <strong>4 sets × 8 reps</strong></li>
                      <li>Weighted / Bodyweight Pull-Ups — <strong>3 sets × 8 reps</strong></li>
                      <li>Seated Cable Row — <strong>3 sets × 10 reps</strong></li>
                      <li>Dumbbell Incline Bicep Curls — <strong>3 sets × 10 reps</strong></li>
                    </ul>
                  </div>

                  <div style={{ background: "var(--canvas)", borderRadius: "8px", border: "1px solid var(--border)", padding: "1.2rem" }}>
                    <h4 style={{ color: "var(--action)", margin: "0 0 0.8rem 0" }}>Day 3: Heavy Legs & Core Stability</h4>
                    <ul style={{ paddingLeft: "1.2rem", margin: 0, fontSize: "0.9rem", color: "var(--ink)", lineHeight: "1.8" }}>
                      <li>Barbell Back Squat — <strong>4 sets × 6-8 reps (120s rest)</strong></li>
                      <li>Leg Press — <strong>3 sets × 10 reps</strong></li>
                      <li>Lying Hamstring Leg Curls — <strong>3 sets × 12 reps</strong></li>
                      <li>Hanging Leg Raises — <strong>3 sets × 15 reps</strong></li>
                    </ul>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* SECTION 2: INDIAN MEAL PLAN */}
          <div style={{ background: "var(--surface)", borderRadius: "14px", border: "1px solid var(--border)", padding: "1.8rem", boxShadow: "0 4px 14px rgba(0,0,0,0.03)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem", flexWrap: "wrap", gap: "0.8rem" }}>
              <div>
                <span style={{ fontSize: "0.8rem", color: "var(--positive)", textTransform: "uppercase", fontWeight: 700 }}>
                  🥗 {diet === "vegetarian" ? "Desi Vegetarian High-Protein Split" : "Desi Non-Vegetarian High-Protein Split"}
                </span>
                <h3 style={{ margin: "0.3rem 0", color: "var(--ink)", fontSize: "1.4rem" }}>
                  Daily Nutrition Target: {calories} kcal
                </h3>
              </div>

              <div style={{ background: "rgba(88, 214, 141, 0.15)", border: "1px solid var(--positive)", padding: "0.5rem 1rem", borderRadius: "8px", fontSize: "0.9rem", color: "var(--positive)", fontWeight: 700 }}>
                Target Protein: {diet === "vegetarian" ? "95g – 115g" : "120g – 140g"}
              </div>
            </div>

            <p style={{ fontSize: "0.9rem", color: "var(--muted)", marginBottom: "1.5rem" }}>
              Crafted around realistic Indian kitchen staples without needing ₹5,000 foreign whey tubs. Uses combinatorial amino-acid pairing (Grains + Legumes).
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.2rem" }}>
              {/* Breakfast */}
              <div style={{ background: "var(--canvas)", padding: "1.2rem", borderRadius: "8px", border: "1px solid var(--border)" }}>
                <span style={{ fontSize: "0.75rem", color: "var(--action)", fontWeight: 700, textTransform: "uppercase" }}>Breakfast (8:30 AM)</span>
                <h4 style={{ margin: "0.4rem 0 0.6rem 0", color: "var(--ink)" }}>
                  {diet === "vegetarian" ? "Paneer Bhurji & Whole Wheat Roti" : "3 Whole Boiled Eggs & Toasted Roti"}
                </h4>
                <p style={{ fontSize: "0.85rem", color: "var(--muted)", margin: 0, lineHeight: "1.6" }}>
                  {diet === "vegetarian"
                    ? "100g Paneer cooked with onion, tomato, green chilies + 2 rotis + green tea. (~24g protein)"
                    : "3 eggs with black pepper + 2 rotis / whole wheat slices + black coffee. (~25g protein)"}
                </p>
              </div>

              {/* Lunch */}
              <div style={{ background: "var(--canvas)", padding: "1.2rem", borderRadius: "8px", border: "1px solid var(--border)" }}>
                <span style={{ fontSize: "0.75rem", color: "var(--action)", fontWeight: 700, textTransform: "uppercase" }}>Lunch (1:30 PM)</span>
                <h4 style={{ margin: "0.4rem 0 0.6rem 0", color: "var(--ink)" }}>
                  {diet === "vegetarian" ? "Dal Tadka, Steamed Rice & Curd" : "Chicken Curry / Breast & Jeera Rice"}
                </h4>
                <p style={{ fontSize: "0.85rem", color: "var(--muted)", margin: 0, lineHeight: "1.6" }}>
                  {diet === "vegetarian"
                    ? "1.5 Katori Toor or Moong Dal + 1 Katori Steamed Rice + 1 Katori Curd (Dahi) + Cucumber salad. (~22g protein)"
                    : "150g boneless chicken breast cooked in home spices + 1 Katori rice + Dal. (~48g protein)"}
                </p>
              </div>

              {/* Snack */}
              <div style={{ background: "var(--canvas)", padding: "1.2rem", borderRadius: "8px", border: "1px solid var(--border)" }}>
                <span style={{ fontSize: "0.75rem", color: "var(--action)", fontWeight: 700, textTransform: "uppercase" }}>Pre-Workout Fuel (5:30 PM)</span>
                <h4 style={{ margin: "0.4rem 0 0.6rem 0", color: "var(--ink)" }}>Roasted Chana & Banana</h4>
                <p style={{ fontSize: "0.85rem", color: "var(--muted)", margin: 0, lineHeight: "1.6" }}>
                  40g Roasted Chana (Bengal gram) + 1 ripe banana + 1 tbsp peanut butter. Sustained glycogen release for heavy lifting. (~12g protein)
                </p>
              </div>

              {/* Dinner */}
              <div style={{ background: "var(--canvas)", padding: "1.2rem", borderRadius: "8px", border: "1px solid var(--border)" }}>
                <span style={{ fontSize: "0.75rem", color: "var(--action)", fontWeight: 700, textTransform: "uppercase" }}>Dinner (8:30 PM)</span>
                <h4 style={{ margin: "0.4rem 0 0.6rem 0", color: "var(--ink)" }}>
                  {diet === "vegetarian" ? "Soya Chunks Curry & Rotis" : "Egg Bhurji / Chicken & Roti"}
                </h4>
                <p style={{ fontSize: "0.85rem", color: "var(--muted)", margin: 0, lineHeight: "1.6" }}>
                  {diet === "vegetarian"
                    ? "50g raw Soya chunks (26g pure protein!) simmered with tomatoes and spices + 2 Rotis + mixed veggies. (~32g protein)"
                    : "3-Egg Bhurji or 100g Chicken + 2 Rotis + raw carrot & onion salad. (~32g protein)"}
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}