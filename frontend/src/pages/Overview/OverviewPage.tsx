import { useCallback, useEffect, useState } from "react";
import { Empty } from "../../components/common/Empty.js";
import { Notice } from "../../components/common/Notice.js";
import { Stat } from "../../components/common/Stat.js";
import {
  IconPlan,
  IconVideo,
  IconLightning,
  IconCoach,
} from "../../components/common/Icons.js";
import { getCleanUsername } from "../../utils/userUtils.js";
import type {
  ActivityProgressDay,
  ApiResponse,
  Measurement,
  Page,
  Plan,
  Profile,
  StrengthRecord,
  Totals,
  User,
} from "../../types/index.js";
import {
  addDays,
  chartDayLabel,
  dateOnly,
  displayWeight,
  formatNumber,
  today,
} from "../../utils/formatters.js";

export function WeeklyActivityTracker({
  data,
  onOpen,
}: {
  data: ActivityProgressDay[];
  onOpen: () => void;
}) {
  const activeDays = data.filter(
    (entry) => Number(entry.activity_count) > 0,
  ).length;
  const totalMinutes = data.reduce(
    (total, entry) => total + Number(entry.activity_minutes),
    0,
  );
  const peakMinutes = Math.max(
    1,
    ...data.map((entry) => Number(entry.activity_minutes)),
  );

  return (
    <section className="surface weekly-activity-card">
      <div className="weekly-tracker-copy">
        <p className="eyebrow">YOUR WEEKLY MOMENTUM</p>
        <h2>Every small effort counts.</h2>
        <p className="muted">
          {activeDays
            ? `${activeDays} ${activeDays === 1 ? "day" : "days"} with movement logged this week. Keep finding your own rhythm.`
            : "Your week is a fresh start. Log a movement session whenever you’re ready."}
        </p>
        <button className="text-button" onClick={onOpen}>
          See activity & sleep <span aria-hidden="true">→</span>
        </button>
      </div>
      <div className="weekly-tracker-visual">
        <div
          className="momentum-ring"
          role="img"
          aria-label={`${activeDays} days with movement logged this week`}
        >
          <svg viewBox="0 0 72 72" aria-hidden="true">
            <circle className="momentum-ring-track" cx="36" cy="36" r="28" />
            <circle
              className="momentum-ring-progress"
              cx="36"
              cy="36"
              r="28"
              style={{ strokeDashoffset: 176 * (1 - activeDays / 7) }}
            />
          </svg>
          <span>
            <strong>{activeDays}</strong>
            <small>of 7 days</small>
          </span>
        </div>
        <div
          className="weekly-bars"
          role="img"
          aria-label={`Activity logged by day. ${formatNumber(totalMinutes, 0)} active minutes this week.`}
        >
          {data.map((entry, index) => {
            const minutes = Number(entry.activity_minutes);
            return (
              <div
                className="weekly-bar-column"
                key={entry.summary_date}
                title={`${chartDayLabel(entry.summary_date)}: ${minutes} active minutes`}
              >
                <div className="weekly-bar-track">
                  <span
                    className={
                      minutes ? "weekly-bar has-activity" : "weekly-bar"
                    }
                    style={{
                      height: `${minutes ? Math.max(9, (minutes / peakMinutes) * 100) : 0}%`,
                      animationDelay: `${index * 65}ms`,
                    }}
                  />
                </div>
                <small>{chartDayLabel(entry.summary_date).slice(0, 1)}</small>
              </div>
            );
          })}
          <span className="weekly-total">
            <strong>{formatNumber(totalMinutes, 0)}</strong>
            <small>active min</small>
          </span>
        </div>
      </div>
    </section>
  );
}

export function OverviewPage({
  api,
  onNavigate,
  user,
}: {
  api: <T>(path: string, init?: RequestInit) => Promise<T>;
  onNavigate: (page: Page) => void;
  user: User;
}) {
  const [greetingHour] = useState(() => new Date().getHours());
  const [plans, setPlans] = useState<Plan[]>([]);
  const [summary, setSummary] = useState<{
    measurements: Measurement[];
    personalRecords: StrengthRecord[];
  } | null>(null);
  const [weeklyProgress, setWeeklyProgress] = useState<ActivityProgressDay[]>(
    [],
  );
  const [nutrition, setNutrition] = useState<Totals | null>(null);
  const [units, setUnits] = useState<"metric" | "imperial">("metric");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    const weekEnd = today();
    const [
      planResult,
      progressResult,
      nutritionResult,
      profileResult,
      weekResult,
    ] = await Promise.allSettled([
      api<ApiResponse<Plan[]>>("/api/v1/workout-plans?limit=5"),
      api<
        ApiResponse<{
          measurements: Measurement[];
          personalRecords: StrengthRecord[];
        }>
      >("/api/v1/progress/summary"),
      api<ApiResponse<unknown[]>>(`/api/v1/nutrition/logs?date=${today()}`),
      api<ApiResponse<Profile>>("/api/v1/profile"),
      api<ApiResponse<ActivityProgressDay[]>>(
        `/api/v1/activity/summary?from=${addDays(weekEnd, -6)}&to=${weekEnd}`,
      ),
    ]);
    if (planResult.status === "fulfilled") setPlans(planResult.value.data);
    if (progressResult.status === "fulfilled")
      setSummary(progressResult.value.data);
    if (nutritionResult.status === "fulfilled") {
      setNutrition(
        nutritionResult.value.data.length
          ? (nutritionResult.value.total ?? null)
          : null,
      );
    }
    if (profileResult.status === "fulfilled")
      setUnits(profileResult.value.data.units);
    if (weekResult.status === "fulfilled")
      setWeeklyProgress(weekResult.value.data);
    const failed = [
      planResult,
      progressResult,
      nutritionResult,
      profileResult,
      weekResult,
    ].filter((result) => result.status === "rejected");
    if (failed.length)
      setError("Some dashboard information could not be loaded.");
    else setError("");
    setLoading(false);
  }, [api]);

  useEffect(() => {
    void load();
  }, [load]);

  const [coachQuestion, setCoachQuestion] = useState<string | null>(null);
  const [coachAnswer, setCoachAnswer] = useState<string | null>(null);

  const askCoach = (q: string, a: string) => {
    setCoachQuestion(q);
    setCoachAnswer(a);
  };

  const latestWeight = summary?.measurements.at(-1);
  const latestPR = summary?.personalRecords[0];
  const greeting =
    greetingHour < 12 ? "morning" : greetingHour < 18 ? "afternoon" : "evening";

  return (
    <>
      <section className="dashboard-hero">
        <div className="dashboard-hero-copy">
          <span className="welcome-pill">
            <i aria-hidden="true" /> YOUR SPACE, YOUR PACE
          </span>
          <h1>
            Good {greeting}, {getCleanUsername(user.email)}.
            <br />
            <em>Show up for you.</em>
          </h1>
          <p>
            Stronger routines start with small steps. See what you’ve logged and
            choose one thing to do for yourself today.
          </p>
          <div className="dashboard-hero-actions">
            <button
              className="button primary"
              onClick={() => onNavigate("activity")}
            >
              Log today’s activity <span aria-hidden="true">→</span>
            </button>
            <button
              className="button hero-secondary"
              onClick={() => onNavigate("progress")}
            >
              Explore progress
            </button>
          </div>
        </div>
        <div className="dashboard-hero-art" aria-hidden="true">
          <div className="hero-orbit hero-orbit-outer" />
          <div className="hero-orbit hero-orbit-inner" />
          <svg viewBox="0 0 220 180" role="presentation">
            <path d="M25 130c24-3 31-48 59-42s34 35 59 17 31-50 52-55" />
            <circle cx="84" cy="88" r="6" />
            <circle cx="143" cy="105" r="6" />
            <circle cx="195" cy="50" r="6" />
          </svg>
          <span className="hero-art-note">A little progress, often.</span>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 1. GUIDED "WHERE DO I START?" 3-STEP ONBOARDING PATH         */}
      {/* ============================================================ */}
      <section style={{ background: "linear-gradient(135deg, #1b302c 0%, #29483f 100%)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: "16px", padding: "1.8rem", marginBottom: "2rem", boxShadow: "0 12px 32px rgba(27,48,44,0.15)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.2rem", flexWrap: "wrap", gap: "0.8rem" }}>
          <div>
            <span style={{ background: "#df684a", color: "#fff", fontSize: "0.72rem", fontWeight: 800, padding: "0.2rem 0.65rem", borderRadius: "12px", letterSpacing: "0.06em", textTransform: "uppercase" }}>
              Quick Start
            </span>
            <h2 style={{ margin: "0.4rem 0 0 0", color: "#ffffff", fontSize: "1.35rem", letterSpacing: "-0.01em" }}>
              Get Started in 3 Simple Steps
            </h2>
          </div>
          <span style={{ fontSize: "0.82rem", color: "#b9cdc4", fontWeight: 500 }}>
            Set up your routine, check your form, and track your first session
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1rem" }}>
          {/* Step 1 */}
          <div
            onClick={() => onNavigate("personalized")}
            style={{ background: "rgba(255, 255, 255, 0.08)", padding: "1.3rem", borderRadius: "12px", border: "1px solid rgba(255, 255, 255, 0.15)", cursor: "pointer", transition: "all 0.15s ease", display: "flex", flexDirection: "column", justifyContent: "space-between" }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#f39c12", marginBottom: "4px" }}>
                <IconPlan size={15} />
                <span style={{ fontSize: "0.78rem", fontWeight: 800, letterSpacing: "0.05em" }}>STEP 1</span>
              </div>
              <h3 style={{ margin: "0.2rem 0 0.5rem 0", color: "#fff", fontSize: "1.05rem" }}>Build Training Split</h3>
              <p style={{ margin: 0, fontSize: "0.84rem", color: "#d0dbd6", lineHeight: "1.5" }}>
                Tailored splits for male hypertrophy or female glute focus, paired with high-protein Desi meal plans.
              </p>
            </div>
            <span style={{ marginTop: "1rem", color: "#58d68d", fontSize: "0.85rem", fontWeight: 700 }}>
              Create Split Now →
            </span>
          </div>

          {/* Step 2 */}
          <div
            onClick={() => onNavigate("videoCoach")}
            style={{ background: "rgba(255, 255, 255, 0.08)", padding: "1.3rem", borderRadius: "12px", border: "1px solid rgba(255, 255, 255, 0.15)", cursor: "pointer", transition: "all 0.15s ease", display: "flex", flexDirection: "column", justifyContent: "space-between" }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#df684a", marginBottom: "4px" }}>
                <IconVideo size={15} />
                <span style={{ fontSize: "0.78rem", fontWeight: 800, letterSpacing: "0.05em" }}>STEP 2</span>
              </div>
              <h3 style={{ margin: "0.2rem 0 0.5rem 0", color: "#fff", fontSize: "1.05rem" }}>Learn Proper Technique</h3>
              <p style={{ margin: 0, fontSize: "0.84rem", color: "#d0dbd6", lineHeight: "1.5" }}>
                Master squats, bench press, and deadlifts with 4K HD technique videos across Beginner, Intermediate & Advanced.
              </p>
            </div>
            <span style={{ marginTop: "1rem", color: "#58d68d", fontSize: "0.85rem", fontWeight: 700 }}>
              Watch Video Guides →
            </span>
          </div>

          {/* Step 3 */}
          <div
            onClick={() => onNavigate("quickLog")}
            style={{ background: "rgba(255, 255, 255, 0.08)", padding: "1.3rem", borderRadius: "12px", border: "1px solid rgba(255, 255, 255, 0.15)", cursor: "pointer", transition: "all 0.15s ease", display: "flex", flexDirection: "column", justifyContent: "space-between" }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#3498db", marginBottom: "4px" }}>
                <IconLightning size={15} />
                <span style={{ fontSize: "0.78rem", fontWeight: 800, letterSpacing: "0.05em" }}>STEP 3</span>
              </div>
              <h3 style={{ margin: "0.2rem 0 0.5rem 0", color: "#fff", fontSize: "1.05rem" }}>Track Today's Workout</h3>
              <p style={{ margin: 0, fontSize: "0.84rem", color: "#d0dbd6", lineHeight: "1.5" }}>
                Record sets, repetitions, and weights in 60 seconds with live volume metrics and automatic 1RM PR calculations.
              </p>
            </div>
            <span style={{ marginTop: "1rem", color: "#58d68d", fontSize: "0.85rem", fontWeight: 700 }}>
              Log Workout Sets →
            </span>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. INTERACTIVE AI FITNESS COACH ONBOARDING WIDGET            */}
      {/* ============================================================ */}
      <section style={{ background: "var(--surface)", borderRadius: "16px", border: "1px solid var(--border)", padding: "1.6rem", marginBottom: "2rem", boxShadow: "0 4px 18px rgba(0,0,0,0.03)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem", flexWrap: "wrap", gap: "0.8rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.8rem" }}>
            <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: "#1b302c", color: "#fff", display: "grid", placeItems: "center" }}>
              <IconCoach size={20} />
            </div>
            <div>
              <h3 style={{ margin: 0, color: "var(--ink)", fontSize: "1.05rem" }}>Personal Training & Nutrition Coach</h3>
              <small style={{ color: "#2a7a58", fontSize: "0.76rem", fontWeight: 600 }}>Active • Sports Biomechanics & Indian Nutrition</small>
            </div>
          </div>
          <button
            className="text-button"
            onClick={() => onNavigate("assistant")}
            style={{ fontWeight: 700, fontSize: "0.85rem", color: "var(--action)", marginLeft: "auto" }}
          >
            Open Full Chat →
          </button>
        </div>

        <p style={{ fontSize: "0.88rem", color: "var(--muted)", margin: "0 0 1rem 0" }}>
          Select a common fitness question below for immediate practical guidance:
        </p>

        {/* Quick Question Pills */}
        <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap", marginBottom: "1.2rem" }}>
          {[
            {
              q: "I'm a complete beginner. What should I do on Day 1?",
              a: "Welcome to fitness! On Day 1: Do not try to lift heavy or exhaust yourself. Start with a 3-Day Full Body routine. Go to our 'Video Technique Guides' tab and watch the Beginner Goblet Squat and Lat Pulldown tutorials. Perform 3 sets of 10-12 controlled reps. Have 20-25g protein after (e.g. Paneer Bhurji or Boiled Eggs) to help recovery!"
            },
            {
              q: "How can I hit 100g protein on an Indian vegetarian diet?",
              a: "It is 100% possible with traditional Indian food! Here is the formula: 100g Paneer = 18.5g protein, 50g Soya Chunks = 26g protein, 1.5 Katori Toor/Moong Dal = 12g protein, 1 Katori Curd = 6g protein, 4 Whole Wheat Rotis = 12g protein, and Roasted Chana snack = 12g. Total = 86g to 105g pure protein without buying expensive foreign supplements!"
            },
            {
              q: "Should boys and girls follow different workout plans?",
              a: "Yes! Female anatomy has a wider pelvic Q-angle and higher volume tolerance due to estrogen, so women thrive on 2:1 Glute/Core emphasis with shorter 60-75s rest. Men's upper-body hypertrophy benefits from progressive mechanical overload on heavy compound presses with 90-120s rest. Check our 'Training Split Generator' tab to generate your custom split!"
            },
            {
              q: "What workouts & foods should women have during period cramps?",
              a: "During Days 1-5 (Menstrual phase), estrogen is low. Skip heavy spinal deadlifts or HIIT. Do gentle Yin Yoga, Child's pose, and a 20-minute walk. Eat warm Palak Dal (replaces lost iron) and drink warm Turmeric Milk (Haldi Doodh) with ginger tea to naturally relax uterine muscles. Check our 'Cycle-Synced Training' tab for your complete 28-day roadmap!"
            }
          ].map((item, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => askCoach(item.q, item.a)}
              style={{
                background: coachQuestion === item.q ? "rgba(223, 104, 74, 0.1)" : "var(--canvas)",
                border: coachQuestion === item.q ? "1px solid var(--action)" : "1px solid var(--border)",
                color: coachQuestion === item.q ? "var(--action)" : "var(--ink)",
                padding: "0.55rem 0.95rem",
                borderRadius: "20px",
                fontSize: "0.82rem",
                cursor: "pointer",
                fontWeight: 600,
                textAlign: "left",
                transition: "all 0.15s ease"
              }}
            >
              {item.q}
            </button>
          ))}
        </div>

        {/* Coach Answer Bubble */}
        {coachAnswer && (
          <div style={{ background: "rgba(42, 122, 88, 0.08)", border: "1px solid rgba(42, 122, 88, 0.25)", borderRadius: "12px", padding: "1.2rem", marginTop: "1rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
              <strong style={{ color: "#2a7a58", fontSize: "0.88rem" }}>Coach Advice:</strong>
              <small style={{ color: "var(--muted)" }}>Tailored for your profile</small>
            </div>
            <p style={{ margin: "0 0 0.8rem 0", fontSize: "0.92rem", color: "var(--ink)", lineHeight: "1.7" }}>
              {coachAnswer}
            </p>
            <button
              className="button primary"
              style={{ fontSize: "0.78rem", padding: "6px 14px" }}
              onClick={() => onNavigate("assistant")}
            >
              Continue Conversation with Coach →
            </button>
          </div>
        )}
      </section>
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
      <div className="stats-grid">
        <Stat
          label="TODAY'S CALORIES"
          value={
            nutrition ? `${formatNumber(nutrition.calories, 0)} kcal` : "—"
          }
          detail={
            nutrition
              ? "From your logged meals"
              : "Log a meal to see your total"
          }
        />
        <Stat
          label="LATEST WEIGHT"
          value={
            latestWeight
              ? `${displayWeight(Number(latestWeight.weight_kg), units)} ${units === "metric" ? "kg" : "lb"}`
              : "—"
          }
          detail={
            latestWeight
              ? `Measured ${dateOnly(latestWeight.measured_on)}`
              : "Add a measurement to begin"
          }
        />
        <Stat
          label="TRAINING PLANS"
          value={String(plans.length)}
          detail={
            plans.length ? "Ready when you are" : "Create your first plan"
          }
        />
        <Stat
          label="TOP LIFT"
          value={
            latestPR
              ? `${displayWeight(Number(latestPR.weight_kg), units)} ${units === "metric" ? "kg" : "lb"}`
              : "—"
          }
          detail={latestPR?.exercise_name ?? "Log a strength record"}
        />
      </div>
      <WeeklyActivityTracker
        data={weeklyProgress}
        onOpen={() => onNavigate("activity")}
      />
      <section className="dashboard-grid">
        <div className="surface">
          <div className="section-heading">
            <div>
              <p className="eyebrow">YOUR ROUTINE</p>
              <h2>Training plans</h2>
            </div>
            <button className="text-button" onClick={() => onNavigate("plans")}>
              View all ↗
            </button>
          </div>
          {loading ? (
            <p className="muted">Loading your plans…</p>
          ) : plans.length ? (
            <div className="plan-list">
              {plans.slice(0, 3).map((plan) => (
                <button
                  className="plan-row"
                  key={plan._id}
                  onClick={() => onNavigate("plans")}
                >
                  <span className="plan-symbol">↗</span>
                  <span>
                    <b>{plan.name}</b>
                    <small>
                      {plan.days.length} training{" "}
                      {plan.days.length === 1 ? "day" : "days"} ·{" "}
                      {plan.goal.replaceAll("_", " ")}
                    </small>
                  </span>
                  <span className="row-arrow">→</span>
                </button>
              ))}
            </div>
          ) : (
            <Empty
              text="No training plan yet."
              action="Create a plan"
              onClick={() => onNavigate("plans")}
            />
          )}
        </div>
        <div className="surface quick-actions">
          <p className="eyebrow">KEEP IT MOVING</p>
          <h2>What's next?</h2>
          <button
            className="quick-link"
            onClick={() => onNavigate("exercises")}
          >
            <span>01</span>
            <b>Explore exercises</b>
            <i>→</i>
          </button>
          <button
            className="quick-link"
            onClick={() => onNavigate("nutrition")}
          >
            <span>02</span>
            <b>Log a meal</b>
            <i>→</i>
          </button>
          <button className="quick-link" onClick={() => onNavigate("progress")}>
            <span>03</span>
            <b>Record progress</b>
            <i>→</i>
          </button>
        </div>
      </section>
      <section className="surface assist-banner">
        <div>
          <p className="eyebrow">BUILT AROUND YOUR DATA</p>
          <h2>Progress, without the guesswork.</h2>
          <p className="muted">
            Your charts only show measurements and training records you've
            entered.
          </p>
        </div>
        <button
          className="button secondary"
          onClick={() => onNavigate("progress")}
        >
          View progress <span>→</span>
        </button>
      </section>
    </>
  );
}
