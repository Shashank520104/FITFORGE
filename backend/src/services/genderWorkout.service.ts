// Gender-Specific Personalized Workout Generator (Boys vs Girls)

export interface UserFitnessProfile {
  name: string;
  gender: 'male' | 'female';
  goal: 'fat_loss' | 'muscle_gain' | 'strength' | 'general_fitness';
  experienceLevel: 'beginner' | 'intermediate' | 'advanced';
  daysPerWeek: number;
}

export function generatePersonalizedWorkoutPlan(profile: UserFitnessProfile) {
  const isFemale = profile.gender === 'female';

  if (isFemale) {
    return {
      planName: `FITFORGE Women's Specialized ${profile.goal.replace('_', ' ').toUpperCase()} Plan`,
      targetGender: "Female",
      biomechanicalFocus: "Glute-to-Quad 2:1 volume ratio, pelvic floor stability, core posture, and toned upper body",
      recommendedRestSeconds: 70,
      weeklySchedule: [
        {
          day: "Monday",
          focus: "Lower Body (Glutes & Hamstring Emphasis)",
          exercises: [
            { name: "Barbell Hip Thrust", sets: "4 sets", reps: "10-12 reps", rest: "75s" },
            { name: "Dumbbell Romanian Deadlift", sets: "3 sets", reps: "12 reps", rest: "60s" },
            { name: "Bulgarian Split Squat", sets: "3 sets", reps: "10 reps each leg", rest: "60s" }
          ]
        },
        {
          day: "Tuesday",
          focus: "Upper Body & Posture",
          exercises: [
            { name: "Lat Pulldown (Wide Grip)", sets: "3 sets", reps: "12 reps", rest: "60s" },
            { name: "Dumbbell Overhead Shoulder Press", sets: "3 sets", reps: "10 reps", rest: "60s" },
            { name: "Face Pulls for Shoulder Posture", sets: "3 sets", reps: "15 reps", rest: "45s" }
          ]
        },
        {
          day: "Thursday",
          focus: "Lower Body (Quad & Calf Shaping)",
          exercises: [
            { name: "Goblet Squats", sets: "4 sets", reps: "12 reps", rest: "60s" },
            { name: "Walking Dumbbell Lunges", sets: "3 sets", reps: "12 steps each", rest: "60s" },
            { name: "Standing Calf Raises", sets: "3 sets", reps: "15 reps", rest: "45s" }
          ]
        },
        {
          day: "Friday",
          focus: "Full Body HIIT & Core Strength",
          exercises: [
            { name: "Kettlebell Swings", sets: "3 sets", reps: "15 reps", rest: "45s" },
            { name: "Plank with Shoulder Taps", sets: "3 sets", reps: "45 seconds", rest: "45s" },
            { name: "Mountain Climbers", sets: "3 sets", reps: "30 seconds", rest: "45s" }
          ]
        }
      ],
      aiCoachTip: "Women have higher estrogen-driven muscular endurance and recover faster between sets. Keep rest periods under 75 seconds to maximize metabolic conditioning."
    };
  } else {
    return {
      planName: `FITFORGE Men's Specialized ${profile.goal.replace('_', ' ').toUpperCase()} Plan`,
      targetGender: "Male",
      biomechanicalFocus: "V-taper hypertrophy (broad shoulders, chest, wide lats) with heavy compound progressive overload",
      recommendedRestSeconds: 120,
      weeklySchedule: [
        {
          day: "Monday",
          focus: "Chest & Triceps (Push Day)",
          exercises: [
            { name: "Barbell Flat Bench Press", sets: "4 sets", reps: "6-8 reps", rest: "120s" },
            { name: "Incline Dumbbell Press", sets: "3 sets", reps: "8-10 reps", rest: "90s" },
            { name: "Cable Chest Flyes", sets: "3 sets", reps: "12 reps", rest: "60s" },
            { name: "Rope Tricep Pushdown", sets: "3 sets", reps: "12 reps", rest: "60s" }
          ]
        },
        {
          day: "Tuesday",
          focus: "Back & Biceps (Pull Day)",
          exercises: [
            { name: "Barbell Bent-Over Row", sets: "4 sets", reps: "8 reps", rest: "90s" },
            { name: "Lat Pulldown or Weighted Pull-ups", sets: "3 sets", reps: "8-10 reps", rest: "90s" },
            { name: "Dumbbell Hammer Curls", sets: "3 sets", reps: "10-12 reps", rest: "60s" }
          ]
        },
        {
          day: "Thursday",
          focus: "Legs & Abs (Heavy Quad/Hamstring Focus)",
          exercises: [
            { name: "Barbell Back Squat", sets: "4 sets", reps: "6-8 reps", rest: "120s" },
            { name: "Leg Press", sets: "3 sets", reps: "10 reps", rest: "90s" },
            { name: "Lying Leg Curls", sets: "3 sets", reps: "12 reps", rest: "60s" },
            { name: "Hanging Leg Raises", sets: "3 sets", reps: "12 reps", rest: "45s" }
          ]
        },
        {
          day: "Friday",
          focus: "Shoulders & Arms (V-Taper Finish)",
          exercises: [
            { name: "Standing Barbell Overhead Press", sets: "4 sets", reps: "6-8 reps", rest: "120s" },
            { name: "Dumbbell Lateral Raises (Drop-set)", sets: "4 sets", reps: "12-15 reps", rest: "60s" },
            { name: "Barbell Bicep Curls", sets: "3 sets", reps: "10 reps", rest: "60s" }
          ]
        }
      ],
      aiCoachTip: "Focus on progressive overload on compound lifts. Rest at least 2 minutes on bench press and squats to allow ATP replenishment for maximum strength output."
    };
  }
}
