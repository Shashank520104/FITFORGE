import { PageHeading } from "../../components/common/PageHeading.js";

export function AboutPage() {
  return (
    <div className="about-page" style={{ padding: "1.5rem", maxWidth: "900px", margin: "0 auto", lineHeight: "1.8", color: "var(--ink)" }}>
      <PageHeading
        eyebrow="OUR FOUNDER & STORY"
        title="Why I Built FITFORGE — From Frustration to Purpose"
        description="A personal note on engineering a fitness platform that actually respects the Indian lifestyle, Indian food, and real human biology."
      />

      <div style={{ background: "var(--surface)", borderRadius: "14px", border: "1px solid var(--border)", padding: "2rem", marginBottom: "2rem", boxShadow: "0 4px 14px rgba(0,0,0,0.03)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem", borderBottom: "1px solid var(--border)", paddingBottom: "1.2rem" }}>
          <div style={{ width: "60px", height: "60px", borderRadius: "50%", background: "var(--action)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", fontWeight: 700, boxShadow: "0 4px 12px rgba(223, 104, 74, 0.3)" }}>
            S
          </div>
          <div>
            <h3 style={{ margin: 0, fontSize: "1.3rem", color: "var(--ink)" }}>Shashank</h3>
            <span style={{ fontSize: "0.85rem", color: "var(--action)", fontWeight: 700 }}>Founder & Lead Architect, FITFORGE • B.Tech CSE</span>
          </div>
        </div>

        <p style={{ fontSize: "1.05rem", color: "var(--ink)", fontStyle: "italic", marginBottom: "1.5rem", borderLeft: "3px solid var(--action)", paddingLeft: "1rem" }}>
          "Generic Western apps told me to eat grilled salmon and avocado toast. But in my home, lunch was dal, roti, and rice. That disconnect was the spark behind FitForge."
        </p>

        <h4 style={{ color: "var(--action)", fontSize: "1.1rem", marginTop: "1.5rem" }}>The Reality of Indian Fitness</h4>
        <p style={{ color: "var(--muted)", fontSize: "0.95rem" }}>
          A few years ago, when I decided to transform my fitness, I downloaded the top-rated apps from the App Store. Within three days, I realized a glaring problem: these apps were engineered for people sitting in California or London who had never stepped foot in an Indian kitchen. 
        </p>
        <p style={{ color: "var(--muted)", fontSize: "0.95rem" }}>
          When I searched for simple staples like <em>Moong Dal Khichdi</em>, <em>Paneer Bhurji</em>, or <em>Chole</em>, the calorie and protein counts were completely inaccurate. Even worse, generic workout apps prescribed the exact same cookie-cutter routines to my sister as they did to me — completely ignoring female hormonal cycles, joint mechanics, or recovery needs.
        </p>

        <h4 style={{ color: "var(--action)", fontSize: "1.1rem", marginTop: "1.5rem" }}>The ₹20,000 Fitness Illusion</h4>
        <p style={{ color: "var(--muted)", fontSize: "0.95rem" }}>
          I watched friends and classmates waste thousands of rupees on expensive trainers and gym memberships that they abandoned within weeks because the plans didn't fit their actual student or work lives. Fitness had become intimidating, exorbitant, and culturally alienated.
        </p>

        <h4 style={{ color: "var(--action)", fontSize: "1.1rem", marginTop: "1.5rem" }}>The FITFORGE Pledge</h4>
        <p style={{ color: "var(--muted)", fontSize: "0.95rem" }}>
          I built FITFORGE with a simple, stubborn belief: <strong style={{ color: "var(--ink)" }}>Indian food is powerful when paired right, and fitness should adapt to human physiology, not the other way around.</strong>
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1rem", marginTop: "1.5rem" }}>
          <div style={{ background: "var(--canvas)", padding: "1rem", borderRadius: "8px", border: "1px solid var(--border)", borderLeft: "4px solid var(--action)" }}>
            <strong style={{ color: "var(--ink)", display: "block", marginBottom: "0.3rem" }}>🍛 Indian Plate First</strong>
            <span style={{ fontSize: "0.85rem", color: "var(--muted)" }}>Pairing dal, paneer, and soya to hit 100g+ protein without expensive foreign supplements.</span>
          </div>

          <div style={{ background: "var(--canvas)", padding: "1rem", borderRadius: "8px", border: "1px solid var(--border)", borderLeft: "4px solid #e63946" }}>
            <strong style={{ color: "var(--ink)", display: "block", marginBottom: "0.3rem" }}>🩸 Cycle-Syncing Empathy</strong>
            <span style={{ fontSize: "0.85rem", color: "var(--muted)" }}>Honoring female hormonal shifts with restorative yoga and anti-cramp nutrition.</span>
          </div>

          <div style={{ background: "var(--canvas)", padding: "1rem", borderRadius: "8px", border: "1px solid var(--border)", borderLeft: "4px solid var(--positive)" }}>
            <strong style={{ color: "var(--ink)", display: "block", marginBottom: "0.3rem" }}>💡 Pocket-Friendly Tech</strong>
            <span style={{ fontSize: "0.85rem", color: "var(--muted)" }}>₹199/month with a 7-day trial, not ₹20,000 corporate paywalls.</span>
          </div>
        </div>

        <p style={{ marginTop: "2rem", color: "var(--ink)", fontWeight: 600, fontSize: "0.95rem" }}>
          FITFORGE isn't just a portfolio project for my placements. It is the platform I wished existed when I first touched a barbell.
        </p>
        <p style={{ margin: 0, color: "var(--action)", fontWeight: 800 }}>— Shashank</p>
      </div>
    </div>
  );
}