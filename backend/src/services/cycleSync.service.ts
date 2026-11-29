// Female Menstrual Cycle Syncing Service (Workouts & Indian Nutrition)

export interface CycleSyncResult {
  currentDay: number;
  phaseName: string;
  hormoneStatus: string;
  energyLevel: 'Low' | 'High' | 'Peak' | 'Moderate';
  recommendedWorkout: {
    intensity: string;
    style: string;
    recommendedExercises: string[];
    exercisesToAvoid: string[];
  };
  nutritionAndPainRelief: {
    desiFoodsToEat: string[];
    foodsToAvoid: string[];
    crampReliefTip: string;
  };
}

export function calculateCycleSync(day: number): CycleSyncResult {
  // Normalize day to 1-28
  const cycleDay = Math.max(1, Math.min(28, day || 1));

  if (cycleDay >= 1 && cycleDay <= 5) {
    return {
      currentDay: cycleDay,
      phaseName: "Menstrual Phase (Day 1 - 5)",
      hormoneStatus: "Estrogen and Progesterone at their lowest levels. Uterine lining shedding.",
      energyLevel: "Low",
      recommendedWorkout: {
        intensity: "Low / Restorative",
        style: "Gentle recovery, mobility, Yin Yoga, and walking",
        recommendedExercises: ["Child's Pose (Balasana)", "Cat-Cow Stretch", "Light 20-minute Outdoor Walk", "Pelvic Tilt Stretches"],
        exercisesToAvoid: ["Heavy Barbell Deadlifts", "High-Intensity Interval Training (HIIT)", "Inversions / Handstands"]
      },
      nutritionAndPainRelief: {
        desiFoodsToEat: [
          "Palak Dal or Methi Roti (Replenishes lost iron)",
          "Warm Ginger & Cinnamon Tea (Relaxes uterine muscles & reduces prostaglandins)",
          "Warm Turmeric Milk (Haldi Doodh) with a pinch of black pepper at bedtime",
          "Dark Chocolate (Rich in Magnesium to curb cramps and mood swings)"
        ],
        foodsToAvoid: ["Excess salty foods (worsens water retention)", "Too much caffeine (aggravates cramps)", "Cold fizzy drinks"],
        crampReliefTip: "Drink warm liquids and place a hot water bag on your lower abdomen for 15 minutes before sleep."
      }
    };
  } else if (cycleDay >= 6 && cycleDay <= 14) {
    return {
      currentDay: cycleDay,
      phaseName: "Follicular Phase (Day 6 - 14)",
      hormoneStatus: "Estrogen rising rapidly. Insulin sensitivity is high and muscle recovery is fast.",
      energyLevel: "High",
      recommendedWorkout: {
        intensity: "High / Progressive Overload",
        style: "Heavy compound weightlifting, sprinting, and new movement learning",
        recommendedExercises: ["Barbell Back Squats", "Hip Thrusts for Glute Volume", "Pull-ups and Lat Pulldowns", "Dumbbell Shoulder Press"],
        exercisesToAvoid: ["None! Your body is primed for strength gains and PRs."]
      },
      nutritionAndPainRelief: {
        desiFoodsToEat: [
          "High-protein Paneer Bhurji with 2 Rotis",
          "Sprouted Moong Salad with lemon and cucumber",
          "Boiled Eggs or Tofu Stir-Fry",
          "Amla or Orange (Vitamin C boosts iron absorption and collagen synthesis)"
        ],
        foodsToAvoid: ["Processed sugary snacks"],
        crampReliefTip: "No cramps in this phase. Capitalize on peak stamina to hit your personal bests!"
      }
    };
  } else if (cycleDay >= 15 && cycleDay <= 17) {
    return {
      currentDay: cycleDay,
      phaseName: "Ovulatory Phase (Day 15 - 17)",
      hormoneStatus: "Luteinizing Hormone (LH) surge, Estrogen peaks, and slight Testosterone peak.",
      energyLevel: "Peak",
      recommendedWorkout: {
        intensity: "Maximum Strength & Power",
        style: "Peak 1RM lifts, Kettlebell complexes, and high-energy circuits",
        recommendedExercises: ["Deadlifts / Romanian Deadlifts", "Barbell Bench Press", "Plyometric Box Jumps", "Overhead Presses"],
        exercisesToAvoid: ["Skipping warm-ups (Estrogen surge makes ligaments slightly more lax, so warm up joints well)"]
      },
      nutritionAndPainRelief: {
        desiFoodsToEat: [
          "Soya Chunks Curry with Brown/White Rice (Dense plant protein)",
          "Rajma (Kidney beans) with jeera rice",
          "Pumpkin Seeds & Sunflower seeds (Rich in Zinc for hormone balance)",
          "Fresh Curd / Chaas with roasted cumin"
        ],
        foodsToAvoid: ["Dehydration - maintain at least 3 liters of water intake daily"],
        crampReliefTip: "High body temperature phase: Stay well-hydrated with lemon water or coconut water."
      }
    };
  } else {
    return {
      currentDay: cycleDay,
      phaseName: "Luteal Phase (Day 18 - 28)",
      hormoneStatus: "Progesterone dominates. Basal body temperature rises, metabolic rate increases by 100-200 kcal.",
      energyLevel: "Moderate",
      recommendedWorkout: {
        intensity: "Moderate / Deload",
        style: "Controlled hypertrophy, Pilates, resistance bands, and steady-state cardio",
        recommendedExercises: ["Dumbbell Incline Press", "Cable Glute Kickbacks", "Mat Pilates & Core Sculpting", "Incline Treadmill Walking"],
        exercisesToAvoid: ["Exhausting 1RM attempts when feeling pre-menstrual fatigue"]
      },
      nutritionAndPainRelief: {
        desiFoodsToEat: [
          "Roasted Chana (Bengal gram) for sustained low-glycemic snacking",
          "Bananas with Peanut Butter (Vitamin B6 and Potassium prevent bloating)",
          "Fresh Curd / Lassi (Probiotics reduce PMS digestive discomfort)",
          "Sweet Potatoes (Shakarkandi) to curb natural pre-period carb cravings"
        ],
        foodsToAvoid: ["Excess sodium/chips (reduces pre-menstrual bloating)", "Excess refined sugar"],
        crampReliefTip: "Sip Chamomile or Peppermint tea in the evening to reduce anxiety and pre-menstrual tension."
      }
    };
  }
}
