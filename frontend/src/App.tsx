import { useEffect, useState } from "react";
import "./App.css";
import { AuthScreen } from "./components/auth/AuthScreen.js";
import { BrandMark } from "./components/common/BrandMark.js";
import { GymArrivalScene } from "./components/common/GymArrivalScene.js";
import { AccountPage } from "./pages/Account/AccountPage.js";
import { ActivityPage } from "./pages/Activity/ActivityPage.js";
import { CoachPage } from "./pages/Coach/CoachPage.js";
import { ExercisesPage } from "./pages/Exercises/ExercisesPage.js";
import { NutritionPage } from "./pages/Nutrition/NutritionPage.js";
import { OverviewPage } from "./pages/Overview/OverviewPage.js";
import { PlansPage } from "./pages/Plans/PlansPage.js";
import { ProgressPage } from "./pages/Progress/ProgressPage.js";
import { WellnessPage } from "./pages/Wellness/WellnessPage.js";
import { CycleSyncPage } from "./pages/CycleSync/CycleSyncPage.js";
import { SubscriptionsPage } from "./pages/Subscriptions/SubscriptionsPage.js";
import { AboutPage } from "./pages/About/AboutPage.js";
import { QuickWorkoutLoggerPage } from "./pages/QuickWorkout/QuickWorkoutLoggerPage.js";
import { PersonalizedPlanPage } from "./pages/PersonalizedPlan/PersonalizedPlanPage.js";
import { VideoCoachPage } from "./pages/VideoCoach/VideoCoachPage.js";
import { LeaderboardPage } from "./pages/Leaderboard/LeaderboardPage.js";
import {
  IconHome,
  IconDumbbell,
  IconLightning,
  IconCoach,
  IconVideo,
  IconPlan,
  IconCycle,
  IconNutrition,
  IconProgress,
  IconCrown,
  IconHeart,
  IconMenu,
  IconUser,
  IconTrophy,
} from "./components/common/Icons.js";
import { refreshSession, useApi, useApiStream, getApiUrl } from "./services/api.js";
import { getCleanUsername } from "./utils/userUtils.js";
import type { Page, Session } from "./types/index.js";

interface NavItem {
  id: Page;
  label: string;
  icon: React.ReactNode;
  badge?: string;
  badgeColor?: string;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

const navSections: NavSection[] = [
  {
    title: "DASHBOARD",
    items: [
      { id: "overview", label: "Dashboard", icon: <IconHome size={17} /> },
      { id: "quickLog", label: "Log Workout", icon: <IconLightning size={17} /> },
    ],
  },
  {
    title: "COACHING & PLANS",
    items: [
      { id: "assistant", label: "Fitness Coach", icon: <IconCoach size={17} /> },
      { id: "videoCoach", label: "Video Technique Guides", icon: <IconVideo size={17} />, badge: "4K" },
      { id: "personalized", label: "Training Split Generator", icon: <IconPlan size={17} /> },
    ],
  },
  {
    title: "HEALTH & RECOVERY",
    items: [
      { id: "cycleSync", label: "Cycle-Synced Training", icon: <IconCycle size={17} /> },
      { id: "nutrition", label: "Nutrition & Protein Log", icon: <IconNutrition size={17} /> },
      { id: "exercises", label: "Exercise Library", icon: <IconDumbbell size={17} /> },
      { id: "progress", label: "Strength Progress & 1RM", icon: <IconProgress size={17} /> },
    ],
  },
  {
    title: "COMMUNITY & RANKINGS",
    items: [
      { id: "leaderboard", label: "National Leaderboard", icon: <IconTrophy size={17} />, badge: "Live", badgeColor: "#58d68d" },
    ],
  },
  {
    title: "MEMBERSHIP & FOUNDER",
    items: [
      { id: "subscriptions", label: "Pro Membership", icon: <IconCrown size={17} />, badge: "Free Trial", badgeColor: "#df684a" },
      { id: "about", label: "About Shashank", icon: <IconHeart size={17} /> },
    ],
  },
];

const mobilePrimaryNav: Array<{ id: Page; label: string; icon: React.ReactNode }> = [
  { id: "overview", label: "Home", icon: <IconHome size={19} /> },
  { id: "assistant", label: "Coach", icon: <IconCoach size={19} /> },
  { id: "quickLog", label: "Workout", icon: <IconLightning size={19} /> },
  { id: "videoCoach", label: "Guides", icon: <IconVideo size={19} /> },
];

function App() {
  const [session, setSession] = useState<Session | null>(null);
  const [page, setPage] = useState<Page>("overview");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);
  const [welcomeAnimation, setWelcomeAnimation] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [sessionError, setSessionError] = useState("");
  const [displayDate] = useState(() => new Date());
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [userAvatar, setUserAvatar] = useState<string>(() => {
    return localStorage.getItem("fitforge_user_avatar") || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80";
  });
  const [userProfileData, setUserProfileData] = useState<{ displayName?: string; equippedBadge?: string }>(() => {
    const raw = localStorage.getItem("fitforge_user_profile");
    if (raw) {
      try {
        return JSON.parse(raw);
      } catch (e) {}
    }
    return { displayName: "Shashank", equippedBadge: "Century Bench" };
  });

  const [theme, setTheme] = useState<string>(() => {
    return localStorage.getItem("fitforge_theme") || "dark";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("fitforge_theme", theme);
  }, [theme]);

  useEffect(() => {
    const themeChangeHandler = (e: any) => {
      const nextTheme = e.detail?.theme || localStorage.getItem("fitforge_theme");
      if (nextTheme) {
        setTheme(nextTheme);
        document.documentElement.setAttribute("data-theme", nextTheme);
      }
    };
    window.addEventListener("fitforge_theme_change", themeChangeHandler);
    return () => window.removeEventListener("fitforge_theme_change", themeChangeHandler);
  }, []);

  const cycleTheme = () => {
    const themeOrder = ["dark", "light", "cyberpunk", "midnight-gold"];
    const currentIndex = themeOrder.indexOf(theme);
    const nextTheme = themeOrder[(currentIndex + 1) % themeOrder.length];
    setTheme(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("fitforge_theme", nextTheme);
    window.dispatchEvent(new CustomEvent("fitforge_theme_change", { detail: { theme: nextTheme } }));
  };

  useEffect(() => {
    const updateHandler = () => {
      const avatar = localStorage.getItem("fitforge_user_avatar");
      if (avatar) setUserAvatar(avatar);
      const raw = localStorage.getItem("fitforge_user_profile");
      if (raw) {
        try {
          setUserProfileData(JSON.parse(raw));
        } catch (e) {}
      }
    };
    window.addEventListener("fitforge_profile_updated", updateHandler);
    return () => window.removeEventListener("fitforge_profile_updated", updateHandler);
  }, []);

  const api = useApi(session, setSession);
  const apiStream = useApiStream(session, setSession);

  useEffect(() => {
    if (!welcomeAnimation) return;
    const timer = window.setTimeout(() => setWelcomeAnimation(false), 1900);
    return () => window.clearTimeout(timer);
  }, [welcomeAnimation]);

  useEffect(() => {
    let active = true;
    refreshSession()
      .then((refreshed) => {
        if (active && refreshed) setSession(refreshed);
      })
      .catch(() => {
        if (active)
          setSessionError(
            "Could not reach FITFORGE. Check your connection and try again.",
          );
      })
      .finally(() => {
        if (active) setCheckingSession(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function logout() {
    try {
      const response = await fetch(getApiUrl("/api/v1/auth/logout"), {
        method: "POST",
        credentials: "include",
      });
      if (!response.ok) {
        setSessionError(
          "Your local session was cleared, but the server could not confirm refresh-token revocation.",
        );
      }
    } catch {
      setSessionError(
        "Your local session was cleared, but the server could not confirm refresh-token revocation.",
      );
    } finally {
      setSession(null);
      setPage("overview");
    }
  }

  if (checkingSession) {
    return (
      <main className="boot-screen">
        <BrandMark />
        <p>Opening your training log…</p>
      </main>
    );
  }

  if (!session) {
    return (
      <>
        {sessionError && (
          <div className="connection-banner" role="alert">
            {sessionError}
          </div>
        )}
        <AuthScreen
          onAuthenticated={(nextSession) => {
            setSession(nextSession);
            setSessionError("");
            if (
              !window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ) {
              setWelcomeAnimation(true);
            }
          }}
        />
      </>
    );
  }

  return (
    <>
      <div className="app-shell">
        <aside className="sidebar">
          <a
            className="brand"
            href="#"
            onClick={(event) => {
              event.preventDefault();
              setPage("overview");
            }}
          >
            <BrandMark /> FITFORGE
          </a>

          <div style={{ padding: "0 6px 12px 6px" }}>
            <button
              className="quick-start-badge"
              style={{ width: "100%", justifyContent: "center", gap: "6px" }}
              onClick={() => setShowOnboarding(true)}
            >
              <IconPlan size={14} />
              <span>Getting Started</span>
            </button>
          </div>

          <nav aria-label="Main navigation">
            {navSections.map((section) => (
              <div className="sidebar-section" key={section.title}>
                <div className="sidebar-section-title">{section.title}</div>
                {section.items.map((item) => (
                  <button
                    className={`nav-item ${page === item.id ? "active" : ""}`}
                    key={item.id}
                    onClick={() => setPage(item.id)}
                  >
                    <span className="nav-icon" aria-hidden="true">
                      {item.icon}
                    </span>
                    <span style={{ flex: 1, textAlign: "left" }}>{item.label}</span>
                    {item.badge && (
                      <span
                        className="sidebar-badge"
                        style={{ background: item.badgeColor || "var(--action)" }}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            ))}
          </nav>

          <div className="sidebar-bottom">
            <button className="account-link" onClick={() => setPage("account")}>
              {userAvatar ? (
                <img
                  src={userAvatar}
                  alt="Avatar"
                  style={{ width: "34px", height: "34px", borderRadius: "50%", objectFit: "cover", border: "1.5px solid var(--action)" }}
                />
              ) : (
                <span className="avatar">
                  {session.user.email[0]?.toUpperCase()}
                </span>
              )}
              <span className="account-text">
                <b>{userProfileData.displayName || getCleanUsername(session.user.email)}</b>
                <small>{userProfileData.equippedBadge ? `🎖️ ${userProfileData.equippedBadge}` : "Personal account"}</small>
              </span>
              <span aria-hidden="true">···</span>
            </button>
          </div>
        </aside>

        <div className="workspace">
          <header className="topbar">
            <span className="mobile-brand">
              <BrandMark /> FITFORGE
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              {/* Quick Theme Switcher */}
              <button
                type="button"
                className="topbar-theme-btn"
                onClick={cycleTheme}
                title={`Current Theme: ${theme}. Click to switch theme.`}
                style={{
                  background: "var(--canvas)",
                  border: "1px solid var(--border)",
                  borderRadius: "20px",
                  padding: "4px 10px",
                  color: "var(--ink)",
                  fontSize: "0.76rem",
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  cursor: "pointer",
                }}
              >
                <span className="desktop-only">
                  {theme === "dark" && "🌙 Dark Iron"}
                  {theme === "light" && "☀️ Light"}
                  {theme === "cyberpunk" && "⚡ Cyberpunk"}
                  {theme === "midnight-gold" && "👑 Gold"}
                </span>
                <span className="mobile-only">
                  {theme === "dark" && "🌙"}
                  {theme === "light" && "☀️"}
                  {theme === "cyberpunk" && "⚡"}
                  {theme === "midnight-gold" && "👑"}
                </span>
              </button>
              <button
                className="quick-start-badge"
                style={{ gap: "6px" }}
                onClick={() => setShowOnboarding(true)}
              >
                <IconPlan size={13} />
                <span className="desktop-only">Getting Started</span>
                <span className="mobile-only">Guide</span>
              </button>
              <span className="topbar-date desktop-only">
                {displayDate.toLocaleDateString(undefined, {
                  weekday: "short",
                  month: "short",
                  day: "numeric",
                })}
              </span>
            </div>
            <button
              className="avatar avatar-button"
              aria-label="Open account"
              onClick={() => setPage("account")}
              style={{ overflow: "hidden", padding: 0 }}
            >
              {userAvatar ? (
                <img
                  src={userAvatar}
                  alt="Avatar"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : (
                session.user.email[0]?.toUpperCase()
              )}
            </button>
          </header>

          <main className="main-content">
            <div className="page-transition" key={page}>
              {page === "overview" && (
                <OverviewPage
                  api={api}
                  onNavigate={setPage}
                  user={session.user}
                />
              )}
              {page === "leaderboard" && <LeaderboardPage onNavigate={setPage} />}
              {page === "videoCoach" && <VideoCoachPage />}
              {page === "quickLog" && <QuickWorkoutLoggerPage />}
              {page === "personalized" && <PersonalizedPlanPage />}
              {page === "plans" && <PlansPage api={api} />}
              {page === "exercises" && <ExercisesPage api={api} />}
              {page === "nutrition" && <NutritionPage api={api} />}
              {page === "cycleSync" && <CycleSyncPage />}
              {page === "subscriptions" && <SubscriptionsPage />}
              {page === "about" && <AboutPage />}
              {page === "activity" && <ActivityPage api={api} />}
              {page === "wellness" && <WellnessPage api={api} />}
              {page === "progress" && <ProgressPage api={api} />}
              {page === "assistant" && <CoachPage apiStream={apiStream} />}
              {page === "account" && (
                <AccountPage api={api} user={session.user} onLogout={logout} onNavigate={setPage} />
              )}
            </div>
          </main>
        </div>

        {/* Floating Quick Coach Button */}
        {page !== "assistant" && (
          <button
            className="floating-coach-btn"
            onClick={() => setPage("assistant")}
            aria-label="Chat with Coach"
          >
            <IconCoach size={16} />
            <span>Ask Coach</span>
          </button>
        )}

        {/* Clean 5-Item Mobile Bottom Bar */}
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {mobilePrimaryNav.map((item) => (
            <button
              className={page === item.id ? "active" : ""}
              key={item.id}
              onClick={() => setPage(item.id)}
            >
              <span aria-hidden="true">{item.icon}</span>
              <small>{item.label}</small>
            </button>
          ))}
          <button
            className={isMoreOpen ? "active" : ""}
            onClick={() => setIsMoreOpen(true)}
            aria-label="More services"
          >
            <span aria-hidden="true"><IconMenu size={19} /></span>
            <small>More</small>
          </button>
        </nav>
      </div>

      {/* Mobile "More" Bottom Sheet Modal */}
      {isMoreOpen && (
        <div className="mobile-more-overlay" onClick={() => setIsMoreOpen(false)}>
          <div className="mobile-more-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="sheet-header">
              <div>
                <strong style={{ fontSize: "1.05rem", color: "var(--ink)" }}>
                  All Services
                </strong>
                <p style={{ margin: 0, fontSize: "0.78rem", color: "var(--muted)" }}>
                  Select an area to explore
                </p>
              </div>
              <button className="sheet-close" onClick={() => setIsMoreOpen(false)}>
                ✕
              </button>
            </div>
            <div className="sheet-grid">
              <button
                className="sheet-item"
                onClick={() => {
                  setPage("personalized");
                  setIsMoreOpen(false);
                }}
              >
                <IconPlan size={22} color="var(--action)" />
                <b style={{ fontSize: "0.88rem" }}>Training Split Generator</b>
                <small style={{ color: "var(--muted)", fontSize: "0.74rem" }}>
                  Custom male & female splits
                </small>
              </button>
              <button
                className="sheet-item"
                onClick={() => {
                  setPage("cycleSync");
                  setIsMoreOpen(false);
                }}
              >
                <IconCycle size={22} color="#b84646" />
                <b style={{ fontSize: "0.88rem" }}>Cycle-Synced Training</b>
                <small style={{ color: "var(--muted)", fontSize: "0.74rem" }}>
                  Hormonal phases & nutrition
                </small>
              </button>
              <button
                className="sheet-item"
                onClick={() => {
                  setPage("nutrition");
                  setIsMoreOpen(false);
                }}
              >
                <IconNutrition size={22} color="#2a7a58" />
                <b style={{ fontSize: "0.88rem" }}>Nutrition & Protein</b>
                <small style={{ color: "var(--muted)", fontSize: "0.74rem" }}>
                  Desi food & protein tracking
                </small>
              </button>
              <button
                className="sheet-item"
                onClick={() => {
                  setPage("exercises");
                  setIsMoreOpen(false);
                }}
              >
                <IconDumbbell size={22} color="var(--ink)" />
                <b style={{ fontSize: "0.88rem" }}>Exercise Library</b>
                <small style={{ color: "var(--muted)", fontSize: "0.74rem" }}>
                  Video tutorials & cues
                </small>
              </button>
              <button
                className="sheet-item"
                onClick={() => {
                  setPage("progress");
                  setIsMoreOpen(false);
                }}
              >
                <IconProgress size={22} color="var(--ink)" />
                <b style={{ fontSize: "0.88rem" }}>Strength Progress</b>
                <small style={{ color: "var(--muted)", fontSize: "0.74rem" }}>
                  1RM charts & volume trends
                </small>
              </button>
              <button
                className="sheet-item"
                onClick={() => {
                  setPage("leaderboard");
                  setIsMoreOpen(false);
                }}
              >
                <IconTrophy size={22} color="#58d68d" />
                <b style={{ fontSize: "0.88rem" }}>National Leaderboard</b>
                <small style={{ color: "var(--muted)", fontSize: "0.74rem" }}>
                  Live rankings & milestone badges
                </small>
              </button>
              <button
                className="sheet-item"
                onClick={() => {
                  setPage("subscriptions");
                  setIsMoreOpen(false);
                }}
              >
                <IconCrown size={22} color="#df684a" />
                <b style={{ fontSize: "0.88rem" }}>Pro Membership</b>
                <small style={{ color: "var(--muted)", fontSize: "0.74rem" }}>
                  7-Day Free Trial
                </small>
              </button>
              <button
                className="sheet-item"
                onClick={() => {
                  setPage("about");
                  setIsMoreOpen(false);
                }}
              >
                <IconHeart size={22} color="#b84646" />
                <b style={{ fontSize: "0.88rem" }}>About Shashank</b>
                <small style={{ color: "var(--muted)", fontSize: "0.74rem" }}>
                  Founder story & journey
                </small>
              </button>
              <button
                className="sheet-item"
                onClick={() => {
                  setPage("quickLog");
                  setIsMoreOpen(false);
                }}
              >
                <IconLightning size={22} color="#f39c12" />
                <b style={{ fontSize: "0.88rem" }}>Log Daily Workout</b>
                <small style={{ color: "var(--muted)", fontSize: "0.74rem" }}>
                  Sets, reps & live volume
                </small>
              </button>
              <button
                className="sheet-item"
                onClick={() => {
                  setPage("account");
                  setIsMoreOpen(false);
                }}
              >
                <IconUser size={22} color="var(--muted)" />
                <b style={{ fontSize: "0.88rem" }}>My Profile</b>
                <small style={{ color: "var(--muted)", fontSize: "0.74rem" }}>
                  Preferences & logout
                </small>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Interactive 60-Second Onboarding Guide Modal */}
      {showOnboarding && (
        <div
          className="onboarding-modal-overlay"
          onClick={() => setShowOnboarding(false)}
        >
          <div
            className="onboarding-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
              <div>
                <span style={{ background: "#df684a", color: "#fff", fontSize: "0.72rem", fontWeight: 800, padding: "2px 8px", borderRadius: "12px", textTransform: "uppercase" }}>
                  60-Second Walkthrough
                </span>
                <h2 style={{ margin: "6px 0 2px 0", color: "var(--ink)", fontSize: "1.35rem" }}>
                  How to Get Started with FITFORGE
                </h2>
                <p style={{ margin: 0, color: "var(--muted)", fontSize: "0.85rem" }}>
                  Follow these 3 easy steps to start your transformation today:
                </p>
              </div>
              <button className="sheet-close" onClick={() => setShowOnboarding(false)}>
                ✕
              </button>
            </div>

            <div style={{ display: "grid", gap: "12px", margin: "16px 0" }}>
              {/* Step 1 */}
              <div style={{ border: "1px solid var(--border)", borderRadius: "12px", padding: "14px", background: "var(--canvas)" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "4px" }}>
                  <b style={{ color: "var(--action)", fontSize: "0.82rem" }}>STEP 1: BUILD YOUR TRAINING SPLIT</b>
                  <span style={{ fontSize: "0.75rem", color: "var(--muted)" }}>Takes 30s</span>
                </div>
                <h4 style={{ margin: "2px 0 4px 0", fontSize: "1rem", color: "var(--ink)" }}>
                  Tailored Male & Female Training Protocols
                </h4>
                <p style={{ margin: "0 0 8px 0", fontSize: "0.82rem", color: "var(--muted)", lineHeight: 1.45 }}>
                  Male workouts emphasize progressive overload and V-taper. Female routines focus on posterior chain and cycle syncing. Includes high-protein Indian meal plans.
                </p>
                <button
                  className="button primary"
                  style={{ fontSize: "0.78rem", padding: "6px 12px" }}
                  onClick={() => {
                    setPage("personalized");
                    setShowOnboarding(false);
                  }}
                >
                  Create Split Now →
                </button>
              </div>

              {/* Step 2 */}
              <div style={{ border: "1px solid var(--border)", borderRadius: "12px", padding: "14px", background: "var(--canvas)" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "4px" }}>
                  <b style={{ color: "var(--action)", fontSize: "0.82rem" }}>STEP 2: CHECK EXERCISE FORM</b>
                  <span style={{ fontSize: "0.75rem", color: "var(--muted)" }}>Injury Prevention</span>
                </div>
                <h4 style={{ margin: "2px 0 4px 0", fontSize: "1rem", color: "var(--ink)" }}>
                  4K Video Guides Across 3 Experience Levels
                </h4>
                <p style={{ margin: "0 0 8px 0", fontSize: "0.82rem", color: "var(--muted)", lineHeight: 1.45 }}>
                  Watch real HD form demonstrations with biomechanical checkpoints before attempting heavy compound lifts.
                </p>
                <button
                  className="button"
                  style={{ fontSize: "0.78rem", padding: "6px 12px" }}
                  onClick={() => {
                    setPage("videoCoach");
                    setShowOnboarding(false);
                  }}
                >
                  Watch Technique Guides →
                </button>
              </div>

              {/* Step 3 */}
              <div style={{ border: "1px solid var(--border)", borderRadius: "12px", padding: "14px", background: "var(--canvas)" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "4px" }}>
                  <b style={{ color: "#2a7a58", fontSize: "0.82rem" }}>STEP 3: LOG DAILY WORKOUTS</b>
                  <span style={{ fontSize: "0.75rem", color: "var(--muted)" }}>Build Momentum</span>
                </div>
                <h4 style={{ margin: "2px 0 4px 0", fontSize: "1rem", color: "var(--ink)" }}>
                  Track Sets, Reps & Automatic 1RM Records
                </h4>
                <p style={{ margin: "0 0 8px 0", fontSize: "0.82rem", color: "var(--muted)", lineHeight: 1.45 }}>
                  Record your training sets and weights in under 60 seconds with live volume calculations.
                </p>
                <button
                  className="button"
                  style={{ fontSize: "0.78rem", padding: "6px 12px" }}
                  onClick={() => {
                    setPage("quickLog");
                    setShowOnboarding(false);
                  }}
                >
                  Log Workout Session →
                </button>
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "1rem" }}>
              <button
                className="text-button"
                onClick={() => {
                  setPage("assistant");
                  setShowOnboarding(false);
                }}
              >
                Need help? Talk to Coach
              </button>
              <button
                className="button primary"
                onClick={() => setShowOnboarding(false)}
              >
                Got it, Let's Begin
              </button>
            </div>
          </div>
        </div>
      )}
      {welcomeAnimation && (
        <section
          className="login-welcome"
          role="status"
          aria-live="polite"
          aria-label="Welcome to FITFORGE"
        >
          <div className="login-welcome-content">
            <BrandMark />
            <p className="eyebrow">YOUR TRAINING FLOOR IS READY</p>
            <h1>Welcome, {getCleanUsername(session?.user?.email, userProfileData.displayName)}! Let’s get stronger, one day at a time.</h1>
            <GymArrivalScene />
            <button
              className="login-welcome-skip"
              onClick={() => setWelcomeAnimation(false)}
            >
              Skip intro
            </button>
          </div>
        </section>
      )}
    </>
  );
}

export default App;
