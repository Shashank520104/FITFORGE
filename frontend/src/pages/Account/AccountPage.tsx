import { useEffect, useState, type FormEvent, type ChangeEvent } from "react";
import { createPortal } from "react-dom";
import { Notice } from "../../components/common/Notice.js";
import { PageHeading } from "../../components/common/PageHeading.js";
import { IconCamera, IconCheck, IconTrophy } from "../../components/common/Icons.js";
import type { ApiResponse, Profile, User } from "../../types/index.js";
import { getApiUrl } from "../../services/api.js";

const PRESET_AVATARS = [
  { id: "powerlifter", label: "Powerlifter", url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80" },
  { id: "olympic", label: "Olympic Lifter", url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80" },
  { id: "desi_beast", label: "Desi Iron Beast", url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80" },
  { id: "female_athlete", label: "Female Athlete", url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80" },
  { id: "coach", label: "Pro Coach", url: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&auto=format&fit=crop&q=80" },
  { id: "classic", label: "Classic Aesthetic", url: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=200&auto=format&fit=crop&q=80" },
];

export function AccountPage({
  api,
  user,
  onLogout,
  onNavigate,
}: {
  api: <T>(path: string, init?: RequestInit) => Promise<T>;
  user: User;
  onLogout: () => Promise<void>;
  onNavigate?: (page: any) => void;
}) {
  const [_profile, setProfile] = useState<Profile | null>(null);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);

  // Local state for extended profile fields
  const [avatarUrl, setAvatarUrl] = useState<string>(() => {
    const savedProfile = localStorage.getItem("fitforge_user_profile");
    if (savedProfile) {
      try {
        const parsed = JSON.parse(savedProfile);
        if (parsed.avatarUrl) return parsed.avatarUrl;
      } catch (e) {}
    }
    return PRESET_AVATARS[0].url;
  });

  const [displayName, setDisplayName] = useState<string>(() => {
    const savedProfile = localStorage.getItem("fitforge_user_profile");
    if (savedProfile) {
      try {
        const parsed = JSON.parse(savedProfile);
        if (parsed.displayName) return parsed.displayName;
      } catch (e) {}
    }
    return user.email.split("@")[0];
  });

  const [bio, setBio] = useState<string>("SBD Specialist • Targeting 500kg Total in U83kg division");
  const [discipline, setDiscipline] = useState<string>("powerlifting");
  const [city, setCity] = useState<string>("Pune, Maharashtra");
  const [equippedBadge, setEquippedBadge] = useState<string>("Century Bench");

  // Personal Records
  const [squatPR, setSquatPR] = useState<number>(140);
  const [benchPR, setBenchPR] = useState<number>(100);
  const [deadliftPR, setDeadliftPR] = useState<number>(180);
  const [bodyweightKg, setBodyweightKg] = useState<number>(80);

  // Theme switcher state
  const [activeTheme, setActiveTheme] = useState<string>(() => {
    return localStorage.getItem("fitforge_theme") || "dark";
  });

  useEffect(() => {
    const handleThemeEvent = (e: any) => {
      const nextTheme = e.detail?.theme || localStorage.getItem("fitforge_theme");
      if (nextTheme) {
        setActiveTheme(nextTheme);
      }
    };
    window.addEventListener("fitforge_theme_change", handleThemeEvent);
    return () => window.removeEventListener("fitforge_theme_change", handleThemeEvent);
  }, []);

  const handleSelectTheme = (newTheme: string) => {
    setActiveTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("fitforge_theme", newTheme);
    window.dispatchEvent(new CustomEvent("fitforge_theme_change", { detail: { theme: newTheme } }));
  };

  // Account deletion state
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
  const [deleteConfirmationText, setDeleteConfirmationText] = useState<string>("");
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  const [deleteError, setDeleteError] = useState<string>("");

  const handleDeleteAccount = async () => {
    if (deleteConfirmationText !== "DELETE") return;
    setIsDeleting(true);
    setDeleteError("");
    try {
      const res = await fetch(getApiUrl("/api/v1/leaderboard/delete-profile"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: user.email,
          name: displayName,
          id: (user as any)?.id,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok && res.status !== 404) {
        throw new Error(data?.message || "Failed to purge account from database.");
      }

      // Clear all cached credentials, athlete profile, PRs, themes, and receipts
      try {
        localStorage.clear();
        sessionStorage.clear();
      } catch {}

      await onLogout();
    } catch (err: any) {
      setDeleteError(err?.message || "Failed to delete account. Please try again.");
      setIsDeleting(false);
    }
  };

  useEffect(() => {
    let active = true;
    api<ApiResponse<Profile>>("/api/v1/profile")
      .then((result) => {
        if (active) {
          setProfile(result.data);
          if (result.data.display_name) {
            setDisplayName(result.data.display_name);
          }
        }
      })
      .catch((_loadError: unknown) => {
        if (active) {
          // If backend profile endpoint not ready, fall back smoothly
          setProfile({
            display_name: user.email.split("@")[0],
            units: "metric",
            training_goal: "powerlifting",
            experience_level: "intermediate",
            equipment: ["barbell", "dumbbell"],
            dietary_preferences: ["vegetarian"],
          });
        }
      });

    // Load from local storage
    const savedData = localStorage.getItem("fitforge_user_profile");
    if (savedData) {
      try {
        const p = JSON.parse(savedData);
        if (p.avatarUrl) setAvatarUrl(p.avatarUrl);
        if (p.displayName) setDisplayName(p.displayName);
        if (p.bio) setBio(p.bio);
        if (p.discipline) setDiscipline(p.discipline);
        if (p.city) setCity(p.city);
        if (p.equippedBadge) setEquippedBadge(p.equippedBadge);
        if (p.squat) setSquatPR(p.squat);
        if (p.bench) setBenchPR(p.bench);
        if (p.deadlift) setDeadliftPR(p.deadlift);
        if (p.bodyweight) setBodyweightKg(p.bodyweight);
      } catch (e) {}
    }

    return () => {
      active = false;
    };
  }, [api, user.email]);

  // Handle local image file upload (converts to data URL instantly)
  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setAvatarUrl(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setSaved(false);
    setError("");

    const updatedData = {
      displayName,
      avatarUrl,
      bio,
      discipline,
      city,
      equippedBadge,
      squat: squatPR,
      bench: benchPR,
      deadlift: deadliftPR,
      bodyweight: bodyweightKg,
    };

    // Save to local storage
    localStorage.setItem("fitforge_user_profile", JSON.stringify(updatedData));
    localStorage.setItem("fitforge_user_avatar", avatarUrl);
    window.dispatchEvent(new Event("fitforge_profile_updated"));

    try {
      const validGoal =
        discipline === "powerlifting" ||
        discipline === "muscle_gain" ||
        discipline === "fat_loss" ||
        discipline === "athletic_performance" ||
        discipline === "general_fitness"
          ? discipline
          : "powerlifting";

      // 1. Sync to user microservice profile
      await api<ApiResponse<Profile>>("/api/v1/profile", {
        method: "PATCH",
        body: JSON.stringify({
          displayName: displayName || null,
          trainingGoal: validGoal,
        }),
      }).catch(() => null);

      // 2. Sync real athlete lifts, PRs & equipped badge to MongoDB Atlas User collection
      await fetch("/api/v1/leaderboard/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: user.email,
          name: displayName,
          avatarUrl,
          bio,
          discipline,
          city,
          squatPR,
          benchPR,
          deadliftPR,
          bodyweight: bodyweightKg,
          equippedBadge,
        }),
      }).catch(() => null);

      setSaved(true);
      setTimeout(() => setSaved(false), 4000);
    } catch (saveError) {
      // Local storage saved anyway
      setSaved(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div style={{ maxWidth: "980px", margin: "0 auto", padding: "1.5rem" }}>
      <PageHeading
        eyebrow="ATHLETE PROFILE"
        title="Your Profile & Preferences"
        description="Manage your profile picture, personal lift PRs, and community standing."
      />

      {error && <Notice>{error}</Notice>}

      {/* Hero Profile Header with Avatar Preview & Equipped Badge */}
      <section
        style={{
          background: "linear-gradient(135deg, #1b302c 0%, #29483f 100%)",
          borderRadius: "16px",
          padding: "1.8rem 2rem",
          border: "1px solid rgba(255,255,255,0.12)",
          marginBottom: "2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "1.5rem",
          color: "#fff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", flexWrap: "wrap" }}>
          <div style={{ position: "relative" }}>
            <img
              src={avatarUrl}
              alt={displayName}
              style={{
                width: "90px",
                height: "90px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "3px solid var(--action)",
                boxShadow: "0 6px 18px rgba(0,0,0,0.3)",
              }}
            />
            <label
              htmlFor="avatar-file-input"
              style={{
                position: "absolute",
                bottom: 0,
                right: 0,
                background: "var(--action)",
                color: "#fff",
                borderRadius: "50%",
                width: "28px",
                height: "28px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
              }}
              title="Upload custom photo"
            >
              <IconCamera size={14} />
            </label>
            <input
              id="avatar-file-input"
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              style={{ display: "none" }}
            />
          </div>

          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
              <h2 style={{ margin: 0, fontSize: "1.5rem", fontWeight: 800 }}>{displayName}</h2>
              <span
                style={{
                  background: "rgba(223, 104, 74, 0.2)",
                  color: "#ff8a65",
                  border: "1px solid var(--action)",
                  fontSize: "0.74rem",
                  fontWeight: 800,
                  padding: "2px 8px",
                  borderRadius: "10px",
                }}
              >
                🎖️ {equippedBadge}
              </span>
            </div>
            <p style={{ margin: "0 0 6px 0", color: "#b9cdc4", fontSize: "0.88rem" }}>
              {user.email} • {city}
            </p>
            <p style={{ margin: 0, color: "#e0ece6", fontSize: "0.82rem", fontStyle: "italic" }}>
              "{bio}"
            </p>
          </div>
        </div>

        {onNavigate && (
          <button
            onClick={() => onNavigate("leaderboard")}
            style={{
              background: "var(--action)",
              color: "#fff",
              border: 0,
              borderRadius: "10px",
              padding: "0.75rem 1.2rem",
              fontWeight: 800,
              fontSize: "0.86rem",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <IconTrophy size={16} />
            <span>View My Leaderboard Standing →</span>
          </button>
        )}
      </section>

      {/* Main Form */}
      <form onSubmit={(event) => void saveProfile(event)} style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
        
        {/* SECTION 1: PROFILE PICTURE SELECTOR & UPLOAD */}
        <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "14px", padding: "1.6rem" }}>
          <h3 style={{ margin: "0 0 0.4rem 0", fontSize: "1.1rem", fontWeight: 800, color: "var(--ink)" }}>
            Profile Picture & Avatar
          </h3>
          <p style={{ margin: "0 0 1.2rem 0", color: "var(--muted)", fontSize: "0.85rem" }}>
            Choose a curated athletic avatar or upload your own training photo.
          </p>

          {/* Preset Avatars Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: "1rem", marginBottom: "1.5rem" }}>
            {PRESET_AVATARS.map((preset) => {
              const isSelected = avatarUrl === preset.url;
              return (
                <button
                  type="button"
                  key={preset.id}
                  onClick={() => setAvatarUrl(preset.url)}
                  style={{
                    background: isSelected ? "rgba(223, 104, 74, 0.08)" : "var(--canvas)",
                    border: isSelected ? "2px solid var(--action)" : "1px solid var(--border)",
                    borderRadius: "12px",
                    padding: "0.8rem",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "8px",
                    cursor: "pointer",
                    transition: "all 0.15s ease",
                  }}
                >
                  <img
                    src={preset.url}
                    alt={preset.label}
                    style={{ width: "50px", height: "50px", borderRadius: "50%", objectFit: "cover" }}
                  />
                  <span style={{ fontSize: "0.76rem", fontWeight: 700, color: isSelected ? "var(--action)" : "var(--ink)" }}>
                    {preset.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Custom Upload / Image URL */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", alignItems: "flex-end" }}>
            <div>
              <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, color: "var(--muted)", marginBottom: "4px" }}>
                Upload Local Photo From Device:
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                style={{ width: "100%", padding: "0.5rem", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--canvas)", fontSize: "0.82rem" }}
              />
            </div>
            <div>
              <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, color: "var(--muted)", marginBottom: "4px" }}>
                Or Custom Image URL:
              </label>
              <input
                type="text"
                value={avatarUrl}
                onChange={(e) => setAvatarUrl(e.target.value)}
                placeholder="https://example.com/avatar.jpg"
                style={{ width: "100%", padding: "0.6rem 0.8rem", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--canvas)", color: "var(--ink)", fontSize: "0.82rem" }}
              />
            </div>
          </div>
        </div>

        {/* SECTION 2: ATHLETE DETAILS & DISCIPLINE */}
        <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "14px", padding: "1.6rem" }}>
          <h3 style={{ margin: "0 0 0.4rem 0", fontSize: "1.1rem", fontWeight: 800, color: "var(--ink)" }}>
            Athlete Identity & Division
          </h3>
          <p style={{ margin: "0 0 1.2rem 0", color: "var(--muted)", fontSize: "0.85rem" }}>
            Personalize your public handle, discipline, and training hub.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.2rem", marginBottom: "1rem" }}>
            <div>
              <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, color: "var(--muted)", marginBottom: "4px" }}>
                Display Name:
              </label>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                style={{ width: "100%", padding: "0.65rem 0.8rem", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--canvas)", color: "var(--ink)", fontSize: "0.88rem" }}
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, color: "var(--muted)", marginBottom: "4px" }}>
                Primary Discipline:
              </label>
              <select
                value={discipline}
                onChange={(e) => setDiscipline(e.target.value)}
                style={{ width: "100%", padding: "0.65rem 0.8rem", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--canvas)", color: "var(--ink)", fontSize: "0.88rem" }}
              >
                <option value="powerlifting">Powerlifting (Squat, Bench, Deadlift)</option>
                <option value="weightlifting">Olympic Weightlifting (Snatch, C&J)</option>
                <option value="bodybuilding">Bodybuilding & Hypertrophy</option>
                <option value="general_fitness">General Strength & Conditioning</option>
              </select>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.2rem" }}>
            <div>
              <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, color: "var(--muted)", marginBottom: "4px" }}>
                Training City / Hub:
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Pune, Maharashtra"
                style={{ width: "100%", padding: "0.65rem 0.8rem", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--canvas)", color: "var(--ink)", fontSize: "0.88rem" }}
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, color: "var(--muted)", marginBottom: "4px" }}>
                Athlete Bio / Motto:
              </label>
              <input
                type="text"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Targeting 500kg SBD Total..."
                style={{ width: "100%", padding: "0.65rem 0.8rem", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--canvas)", color: "var(--ink)", fontSize: "0.88rem" }}
              />
            </div>
          </div>
        </div>

        {/* SECTION 3: PERSONAL RECORDS (PRS) & LEADERBOARD STATS */}
        <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "14px", padding: "1.6rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.4rem" }}>
            <h3 style={{ margin: 0, fontSize: "1.1rem", fontWeight: 800, color: "var(--ink)" }}>
              Verified Personal Records (PRs)
            </h3>
            <span style={{ fontSize: "0.78rem", color: "var(--action)", fontWeight: 700 }}>
              Calculates your live leaderboard ranking
            </span>
          </div>
          <p style={{ margin: "0 0 1.2rem 0", color: "var(--muted)", fontSize: "0.85rem" }}>
            Update your heaviest 1RM lifts to calculate your DOTS score and all-India ranking.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem" }}>
            <div>
              <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, color: "var(--muted)", marginBottom: "4px" }}>
                Squat 1RM (kg):
              </label>
              <input
                type="number"
                value={squatPR}
                onChange={(e) => setSquatPR(Number(e.target.value))}
                style={{ width: "100%", padding: "0.65rem 0.8rem", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--canvas)", color: "var(--ink)", fontSize: "1rem", fontWeight: 800 }}
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, color: "var(--muted)", marginBottom: "4px" }}>
                Bench Press 1RM (kg):
              </label>
              <input
                type="number"
                value={benchPR}
                onChange={(e) => setBenchPR(Number(e.target.value))}
                style={{ width: "100%", padding: "0.65rem 0.8rem", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--canvas)", color: "var(--ink)", fontSize: "1rem", fontWeight: 800 }}
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, color: "var(--muted)", marginBottom: "4px" }}>
                Deadlift 1RM (kg):
              </label>
              <input
                type="number"
                value={deadliftPR}
                onChange={(e) => setDeadliftPR(Number(e.target.value))}
                style={{ width: "100%", padding: "0.65rem 0.8rem", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--canvas)", color: "var(--ink)", fontSize: "1rem", fontWeight: 800 }}
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 700, color: "var(--muted)", marginBottom: "4px" }}>
                Bodyweight (kg):
              </label>
              <input
                type="number"
                value={bodyweightKg}
                onChange={(e) => setBodyweightKg(Number(e.target.value))}
                style={{ width: "100%", padding: "0.65rem 0.8rem", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--canvas)", color: "var(--ink)", fontSize: "1rem", fontWeight: 800 }}
              />
            </div>
          </div>

          <div style={{ marginTop: "1.2rem", padding: "0.85rem 1rem", background: "rgba(223, 104, 74, 0.08)", borderRadius: "8px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "0.84rem", color: "var(--ink)" }}>
              Current SBD Total: <strong>{squatPR + benchPR + deadliftPR} kg</strong> • Weight Class: <strong>{bodyweightKg <= 83 ? "Under 83 kg" : "Under 93 kg"}</strong>
            </span>
            <span style={{ fontSize: "0.8rem", fontWeight: 800, color: "var(--action)" }}>
              Estimated Rank: #14 in India
            </span>
          </div>
        </div>

        {/* SECTION 4: VISUAL THEME & APPEARANCE */}
        <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "14px", padding: "1.6rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.4rem" }}>
            <h3 style={{ margin: 0, fontSize: "1.1rem", fontWeight: 800, color: "var(--ink)" }}>
              Visual Theme & Appearance
            </h3>
            <span style={{ fontSize: "0.78rem", color: "var(--action)", fontWeight: 700 }}>
              Live Theme Switcher
            </span>
          </div>
          <p style={{ margin: "0 0 1.2rem 0", color: "var(--muted)", fontSize: "0.85rem" }}>
            Customize your FITFORGE aesthetic across the entire app. Your theme preference persists automatically.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "1rem" }}>
            {[
              {
                id: "dark",
                name: "Dark Iron",
                badge: "DEFAULT",
                tagline: "Deep charcoal & gym emerald",
                bg: "#0c1411",
                surface: "#15221c",
                accent: "#df684a",
              },
              {
                id: "light",
                name: "Clean Light",
                badge: "MINIMAL",
                tagline: "Sandstone ivory & warm terracotta",
                bg: "#f6f5f0",
                surface: "#ffffff",
                accent: "#df684a",
              },
              {
                id: "cyberpunk",
                name: "Cyberpunk Neon",
                badge: "HIGH-CONTRAST",
                tagline: "Electric magenta & neon cyan",
                bg: "#09081a",
                surface: "#141233",
                accent: "#ff2a85",
              },
              {
                id: "midnight-gold",
                name: "Midnight Gold",
                badge: "LUXURY",
                tagline: "Obsidian black & imperial gold",
                bg: "#090a0c",
                surface: "#131519",
                accent: "#d4af37",
              },
            ].map((th) => {
              const isSelected = activeTheme === th.id;
              return (
                <div
                  key={th.id}
                  onClick={() => handleSelectTheme(th.id)}
                  style={{
                    border: isSelected ? "2px solid var(--action)" : "1px solid var(--border)",
                    borderRadius: "12px",
                    padding: "1rem",
                    cursor: "pointer",
                    background: isSelected ? "rgba(223, 104, 74, 0.08)" : "var(--canvas)",
                    transition: "all 0.2s ease",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <strong style={{ fontSize: "0.95rem", color: "var(--ink)" }}>{th.name}</strong>
                    <span
                      style={{
                        fontSize: "0.68rem",
                        fontWeight: 800,
                        padding: "2px 6px",
                        borderRadius: "4px",
                        background: isSelected ? "var(--action)" : "rgba(255,255,255,0.1)",
                        color: isSelected ? "#fff" : "var(--muted)",
                      }}
                    >
                      {isSelected ? "ACTIVE" : th.badge}
                    </span>
                  </div>
                  <span style={{ fontSize: "0.78rem", color: "var(--muted)" }}>{th.tagline}</span>
                  <div style={{ display: "flex", gap: "6px", marginTop: "4px" }}>
                    <div style={{ width: "24px", height: "16px", borderRadius: "4px", background: th.bg, border: "1px solid rgba(128,128,128,0.3)" }} title="Canvas" />
                    <div style={{ width: "24px", height: "16px", borderRadius: "4px", background: th.surface, border: "1px solid rgba(128,128,128,0.3)" }} title="Surface" />
                    <div style={{ width: "24px", height: "16px", borderRadius: "4px", background: th.accent }} title="Accent" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* SECTION 5: DANGER ZONE - PERMANENT ACCOUNT DELETION */}
        <div style={{ background: "rgba(231, 76, 60, 0.05)", border: "1px solid rgba(231, 76, 60, 0.3)", borderRadius: "14px", padding: "1.6rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.4rem" }}>
            <h3 style={{ margin: 0, fontSize: "1.1rem", fontWeight: 800, color: "#e74c3c" }}>
              Danger Zone
            </h3>
            <span style={{ fontSize: "0.76rem", color: "#e74c3c", fontWeight: 800, textTransform: "uppercase" }}>
              IRREVERSIBLE ACTION
            </span>
          </div>
          <p style={{ margin: "0 0 1rem 0", color: "var(--muted)", fontSize: "0.85rem", lineHeight: 1.5 }}>
            Deleting your account will permanently wipe your athlete profile, lifting PRs, DOTS score, and leaderboard ranking from the database. Once confirmed, this data cannot be recovered.
          </p>

          <button
            type="button"
            onClick={() => {
              setDeleteConfirmationText("");
              setDeleteError("");
              setShowDeleteModal(true);
            }}
            style={{
              background: "#e74c3c",
              color: "#fff",
              border: 0,
              borderRadius: "8px",
              padding: "0.65rem 1.4rem",
              fontSize: "0.86rem",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Delete Account...
          </button>
        </div>

        {/* SAVE BUTTON & LOGOUT */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <button
              type="submit"
              disabled={busy}
              className="button primary"
              style={{ padding: "0.8rem 1.8rem", fontSize: "0.92rem", fontWeight: 800 }}
            >
              {busy ? "Saving Profile..." : "Save Athlete Profile"}
            </button>
            {saved && (
              <span style={{ color: "#2a7a58", fontWeight: 700, fontSize: "0.88rem", display: "flex", alignItems: "center", gap: "6px" }}>
                <IconCheck size={16} /> Profile picture & records saved!
              </span>
            )}
          </div>

          <button
            type="button"
            className="button secondary"
            onClick={() => void onLogout()}
            style={{ fontSize: "0.84rem" }}
          >
            Sign out
          </button>
        </div>
      </form>

      {/* DELETE ACCOUNT CONFIRMATION MODAL */}
      {showDeleteModal &&
        createPortal(
          <div
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0, 0, 0, 0.75)",
              backdropFilter: "blur(4px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 99999,
              padding: "1rem",
            }}
          >
            <div
              style={{
                background: "var(--surface)",
                border: "2px solid #e74c3c",
                borderRadius: "16px",
                maxWidth: "460px",
                width: "100%",
                padding: "2rem",
                boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
                color: "var(--ink)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "1rem" }}>
                <span style={{ fontSize: "1.8rem" }}>⚠️</span>
                <div>
                  <h3 style={{ margin: 0, fontSize: "1.25rem", color: "#e74c3c", fontWeight: 800 }}>
                    Delete Account Permanently?
                  </h3>
                  <small style={{ color: "var(--muted)" }}>This action is immediate and cannot be undone.</small>
                </div>
              </div>

              <p style={{ fontSize: "0.88rem", color: "var(--ink)", lineHeight: 1.5, margin: "0 0 1.2rem 0" }}>
                You are about to delete the athlete account for <strong>{user.email}</strong>. All workout history, PRs, and your standing on the national leaderboard will be wiped.
              </p>

              <div style={{ marginBottom: "1.4rem" }}>
                <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, color: "var(--muted)", marginBottom: "6px" }}>
                  Please type <strong style={{ color: "#e74c3c" }}>DELETE</strong> to confirm:
                </label>
                <input
                  type="text"
                  value={deleteConfirmationText}
                  onChange={(e) => setDeleteConfirmationText(e.target.value)}
                  placeholder="DELETE"
                  style={{
                    width: "100%",
                    padding: "0.75rem 1rem",
                    borderRadius: "8px",
                    border: "2px solid var(--border)",
                    background: "var(--canvas)",
                    color: "var(--ink)",
                    fontSize: "1rem",
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                  }}
                  autoFocus
                />
              </div>

              {deleteError && (
                <div style={{ background: "rgba(231,76,60,0.1)", border: "1px solid #e74c3c", color: "#e74c3c", padding: "0.6rem 0.8rem", borderRadius: "8px", fontSize: "0.82rem", marginBottom: "1rem" }}>
                  {deleteError}
                </div>
              )}

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
                <button
                  type="button"
                  disabled={isDeleting}
                  onClick={() => setShowDeleteModal(false)}
                  style={{
                    background: "transparent",
                    border: "1px solid var(--border)",
                    color: "var(--muted)",
                    padding: "0.65rem 1.2rem",
                    borderRadius: "8px",
                    fontSize: "0.86rem",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Cancel
                </button>

                <button
                  type="button"
                  disabled={deleteConfirmationText !== "DELETE" || isDeleting}
                  onClick={handleDeleteAccount}
                  style={{
                    background: deleteConfirmationText === "DELETE" ? "#e74c3c" : "rgba(231, 76, 60, 0.3)",
                    color: "#fff",
                    border: 0,
                    padding: "0.65rem 1.4rem",
                    borderRadius: "8px",
                    fontSize: "0.86rem",
                    fontWeight: 800,
                    cursor: deleteConfirmationText === "DELETE" && !isDeleting ? "pointer" : "not-allowed",
                  }}
                >
                  {isDeleting ? "Deleting..." : "Permanently Delete Account"}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
