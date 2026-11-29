import { Router, Request, Response } from "express";

const router = Router();

router.get("/", (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    platform: "FITFORGE",
    version: "2.0.0",
    founder: {
      name: "Shashank",
      role: "Founder & Lead Architect, FITFORGE",
      background: "B.Tech Computer Science & Engineering"
    },
    mission: "Empowering every Indian to achieve peak health and fitness through scientific, empathetic, and culturally-aligned technology.",
    story: {
      headline: "Why I Built FITFORGE — From Frustration to Purpose",
      personalJourney: [
        "A few years ago, when I decided to transform my own fitness, I downloaded the top-rated apps from the App Store.",
        "Within three days, I hit a massive barrier: these apps were engineered for Western lifestyles. They told me to eat grilled salmon, kale smoothies, and avocado toast, completely ignoring the reality of an Indian kitchen where Dal, Roti, Paneer, and Rice are daily staples.",
        "Even worse, generic apps gave the exact same rigid workout to my sister as they did to me — completely ignoring female hormonal cycles, joint mechanics, or recovery needs.",
        "I watched friends and family waste hard-earned money on expensive trainers and gym memberships they abandoned in weeks because the plans didn't fit their actual lives.",
        "That was the spark behind FITFORGE. I decided to engineer a platform that honors the Indian plate, respects female biology with cycle-syncing, provides multi-level video guidance, and remains affordable for every college student and young professional in India."
      ],
      corePrinciples: [
        "No westernized dietary alienation: Indian food is powerful when paired right.",
        "Empathetic female health: Honoring natural hormonal cycles rather than forcing burnout.",
        "Affordable pricing: ₹199/month with 7-day trial, not ₹20,000 corporate paywalls.",
        "Clean, reliable software engineering: Built with TypeScript, Express, MongoDB, and Redis."
      ]
    }
  });
});

export default router;
