import { Router, Request, Response } from "express";

const router = Router();

// Fallback intelligent biomechanical & Indian nutrition knowledge
function generateExpertAnswer(question: string): string {
  const lower = question.toLowerCase();

  if (lower.includes("day 1") || lower.includes("beginner") || lower.includes("start") || lower.includes("first")) {
    return `🎯 Day 1 Starter Protocol:
1. Mindset: Your goal on Day 1 is learning movement mechanics, not muscle fatigue.
2. Warm-up (5 mins): Arm circles, cat-cow, 10 bodyweight squats.
3. Foundation Exercises:
   • Goblet Squat: 3 sets × 10 reps (keeps spine upright).
   • Lat Pulldown or Seated Cable Row: 3 sets × 10 reps.
   • Dumbbell Chest Press or Pushups: 3 sets × 8-10 reps.
4. Rest: 90 seconds between sets.
5. Post-Workout Fuel: 20-25g protein within 90 minutes (e.g. 100g Paneer or 3 boiled eggs). Check our '4K Video Guides' tab before you lift!`;
  }

  if (lower.includes("boy") || lower.includes("men") || lower.includes("v-taper") || lower.includes("hypertrophy")) {
    return `🧬 Male-Tailored Hypertrophy Protocol (V-Taper Architecture):
• Focus: Mechanical tension & progressive overload on heavy compound movements.
• Target Split (Push / Pull / Legs):
  - Push: Incline Barbell Press, Overhead Dumbbell Press, Lateral Raises, Tricep Pushdown.
  - Pull: Pull-ups / Lat Pulldown, T-Bar Rows, Face Pulls, Incline Bicep Curls.
  - Legs: Back Squat, Romanian Deadlift, Walking Lunges, Calf Raises.
• Rest: 90-120 seconds between heavy compound sets.
• Target: 1.6g to 2.0g protein/kg bodyweight. Check the 'Boys & Girls Plan' tab!`;
  }

  if (lower.includes("girl") || lower.includes("women") || lower.includes("glute") || lower.includes("female")) {
    return `🌸 Female-Tailored Biomechanics & Glute Protocol:
• Advantage: Higher slow-twitch muscle fiber density & estrogen-mediated fatigue resistance.
• 2:1 Glute/Quad Focus:
  - Hip Thrusts (4×10 with 3s hold), Bulgarian Split Squats (3×10/leg), Romanian Deadlifts (3×10), Cable Kickbacks (3×15).
  - Upper Sculpt: Lat Pulldown (3×10), Seated Shoulder Press (3×12), Lateral Raises (3×15).
• Rest: 60-75s between sets. Check the 'Boys & Girls Plan' and 'Cycle Syncing' tab!`;
  }

  if (lower.includes("cramp") || lower.includes("period") || lower.includes("menstrual") || lower.includes("cycle")) {
    return `🩸 Menstrual Phase (Days 1-5) Cramp Relief Protocol:
• Movement: Low-intensity gentle walking, Child's Pose (Balasana), and Reclined Butterfly Pose to decompress pelvic floor muscles.
• Desi Healing Foods:
  1. Palak Dal: Replenishes lost iron & supplies cramp-relieving magnesium.
  2. Haldi Doodh (Warm Turmeric Milk): Anti-inflammatory curcumin relaxes uterine contractions. Drink warm before sleep.
  3. Adrak (Ginger) Tea: Clinically proven to reduce prostaglandin cramps as effectively as painkillers.
Check our 'Cycle Sync' tab for your complete 28-day roadmap!`;
  }

  if (lower.includes("protein") || lower.includes("vegetarian") || lower.includes("desi") || lower.includes("indian")) {
    return `🥗 100g+ Protein Indian Vegetarian Blueprint:
• Breakfast: 100g Fresh Paneer Bhurji + 2 Rotis = 24g Protein
• Mid-Morning: 40g Roasted Chana (Bhuna Chana) + 10 Almonds = 10.5g Protein
• Lunch: 1.5 Katori Thick Dal + 1 Katori Fresh Dahi + Rice = 18g Protein
• Evening: 50g Soya Chunks Curry/Bhuna = 26g Protein
• Dinner: Mixed Moong Dal Salad or Paneer Sabzi + Rotis = 16g Protein
• Bedtime: 1 Glass Warm Cow Milk (250ml) = 8g Protein
👉 Total: 102.5g pure Desi protein without expensive foreign supplements!`;
  }

  return `💪 FITFORGE Coach Guidance:
Consistency is the secret to permanent fitness. Aim for 3-4 structured sessions per week, track your sets and reps in our 'Log Workout' tab, and maintain 1.2g-1.6g protein per kg bodyweight. Feel free to ask about specific exercises, Desi meal plans, or video form cues!`;
}

// POST /api/v1/coach/chat
router.post("/chat", (req: Request, res: Response) => {
  const { question } = req.body;
  const reply = generateExpertAnswer(question || "How should I start?");
  res.json({
    success: true,
    data: {
      reply,
      provider: "FITFORGE Biomechanics & Nutrition Engine",
      model: "fitforge-coach-v2"
    }
  });
});

// POST /api/v1/coach/stream
router.post("/stream", async (req: Request, res: Response) => {
  const { question } = req.body;
  const prompt = question || "How should I start on Day 1?";

  res.status(200).set({
    "content-type": "text/event-stream; charset=utf-8",
    "cache-control": "no-cache, no-transform",
    connection: "keep-alive",
    "x-accel-buffering": "no"
  });
  res.flushHeaders?.();

  const sendEvent = (event: object) => {
    res.write(`data: ${JSON.stringify(event)}\n\n`);
  };

  // Try calling local Ollama if available
  let streamed = false;
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);

    const ollamaRes = await fetch("http://127.0.0.1:11434/api/chat", {
      method: "POST",
      signal: controller.signal,
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        model: "qwen2.5:3b",
        stream: true,
        messages: [
          {
            role: "system",
            content: "You are FITFORGE AI Coach, an expert fitness biomechanics coach and Indian nutritionist. Keep answers practical, clear, encouraging, with actionable bullet points."
          },
          { role: "user", content: prompt }
        ]
      })
    });
    clearTimeout(timeout);

    if (ollamaRes.ok && ollamaRes.body) {
      const reader = ollamaRes.body.getReader();
      const decoder = new TextDecoder();
      let pending = "";
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        pending += decoder.decode(value, { stream: true });
        const lines = pending.split(/\r?\n/);
        pending = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.trim()) continue;
          try {
            const parsed = JSON.parse(line);
            const token = parsed?.message?.content;
            if (token) {
              streamed = true;
              sendEvent({ type: "token", token });
            }
          } catch {
            // ignore malformed chunk
          }
        }
      }
      sendEvent({ type: "done" });
      res.end();
      return;
    }
  } catch {
    // Ollama busy or offline, fall through to expert generator
  }

  // Fast expert fallback stream
  const answer = generateExpertAnswer(prompt);
  const words = answer.split(" ");
  for (let i = 0; i < words.length; i++) {
    const token = (i === 0 ? "" : " ") + words[i];
    sendEvent({ type: "token", token });
    if (i % 3 === 0) {
      await new Promise((resolve) => setTimeout(resolve, 25));
    }
  }

  sendEvent({ type: "done" });
  res.end();
});

export default router;
