// Simple and clean service for Exercise Video Explanations (Beginner, Intermediate, Advanced)

export interface ExerciseGuide {
  id: string;
  name: string;
  muscleGroup: string;
  beginner: {
    title: string;
    videoUrl: string;
    tips: string[];
    commonMistakes: string[];
    recommendedReps: string;
  };
  intermediate: {
    title: string;
    videoUrl: string;
    tips: string[];
    commonMistakes: string[];
    recommendedReps: string;
  };
  advanced: {
    title: string;
    videoUrl: string;
    tips: string[];
    commonMistakes: string[];
    recommendedReps: string;
  };
}

export const EXERCISE_GUIDES: ExerciseGuide[] = [
  {
    id: "barbell-squat",
    name: "Barbell Back Squat",
    muscleGroup: "Quads, Glutes & Core",
    beginner: {
      title: "Goblet Squat (Beginner Variation)",
      videoUrl: "https://assets.fitforge.dev/videos/squats/beginner-goblet.mp4",
      tips: ["Hold dumbbell close to your chest", "Keep chest upright and feet shoulder-width", "Sit back like sitting in a chair"],
      commonMistakes: ["Knees caving inward", "Heels lifting off the ground"],
      recommendedReps: "3 sets of 10-12 reps"
    },
    intermediate: {
      title: "Standard Barbell Back Squat",
      videoUrl: "https://assets.fitforge.dev/videos/squats/intermediate-barbell.mp4",
      tips: ["Rest barbell on upper traps", "Brace your core before descending", "Hit parallel depth below hip crease"],
      commonMistakes: ["Rounding lower back (butt wink)", "Looking straight up at ceiling"],
      recommendedReps: "4 sets of 8-10 reps"
    },
    advanced: {
      title: "Paused Deficit / Tempo Squat",
      videoUrl: "https://assets.fitforge.dev/videos/squats/advanced-pause.mp4",
      tips: ["3-second descent (eccentric control)", "2-second dead stop pause at the bottom", "Explosive upward drive"],
      commonMistakes: ["Bouncing out of the hole without control"],
      recommendedReps: "4 sets of 5-6 reps (RPE 8-9)"
    }
  },
  {
    id: "bench-press",
    name: "Chest Press / Bench Press",
    muscleGroup: "Chest, Triceps & Front Delts",
    beginner: {
      title: "Dumbbell Flat Bench Press",
      videoUrl: "https://assets.fitforge.dev/videos/bench/beginner-dumbbell.mp4",
      tips: ["Keep elbows at a 45-degree angle to protect shoulders", "Plant feet firmly on the floor"],
      commonMistakes: ["Flaring elbows out to 90 degrees"],
      recommendedReps: "3 sets of 10 reps"
    },
    intermediate: {
      title: "Standard Barbell Bench Press",
      videoUrl: "https://assets.fitforge.dev/videos/bench/intermediate-barbell.mp4",
      tips: ["Squeeze shoulder blades together", "Touch lower chest with control and press straight up"],
      commonMistakes: ["Bouncing bar off chest", "Lifting hips off the bench"],
      recommendedReps: "4 sets of 6-8 reps"
    },
    advanced: {
      title: "Spoto Press / 1.5 Rep Paused Bench",
      videoUrl: "https://assets.fitforge.dev/videos/bench/advanced-spoto.mp4",
      tips: ["Pause 1-inch above the chest to eliminate momentum", "Maximize tension on pectoral muscle fibers"],
      commonMistakes: ["Losing shoulder retraction under heavy load"],
      recommendedReps: "4 sets of 5 reps"
    }
  },
  {
    id: "deadlift",
    name: "Deadlift / Hip Hinge",
    muscleGroup: "Hamstrings, Glutes & Entire Back",
    beginner: {
      title: "Romanian Deadlift with Dumbbells",
      videoUrl: "https://assets.fitforge.dev/videos/deadlift/beginner-rdl.mp4",
      tips: ["Push hips back as if touching a wall behind you", "Keep slight bend in knees, feel hamstring stretch"],
      commonMistakes: ["Squatting down instead of hinging hips back"],
      recommendedReps: "3 sets of 10-12 reps"
    },
    intermediate: {
      title: "Conventional Barbell Deadlift",
      videoUrl: "https://assets.fitforge.dev/videos/deadlift/intermediate-conventional.mp4",
      tips: ["Bar stays in contact with shins", "Pull slack out of the bar before pushing the floor away"],
      commonMistakes: ["Hips rising too fast before chest"],
      recommendedReps: "3 sets of 5 reps"
    },
    advanced: {
      title: "Deficit Deadlift / Pause Deadlift",
      videoUrl: "https://assets.fitforge.dev/videos/deadlift/advanced-deficit.mp4",
      tips: ["Stand on a 2-inch platform to increase range of motion", "Pause at mid-shin for 2 seconds"],
      commonMistakes: ["Rounding upper and lower spine"],
      recommendedReps: "3 sets of 4 reps"
    }
  }
];

export function getAllExerciseGuides() {
  return EXERCISE_GUIDES;
}

export function getExerciseGuideById(id: string) {
  return EXERCISE_GUIDES.find((item) => item.id.toLowerCase() === id.toLowerCase());
}
