import { Router, Request, Response } from "express";
import { generatePersonalizedWorkoutPlan } from "../services/genderWorkout.service.js";

const router = Router();

// POST /api/v1/gender-workouts/generate
router.post("/generate", (req: Request, res: Response) => {
  const { name = "Athlete", gender = "male", goal = "muscle_gain", experienceLevel = "beginner", daysPerWeek = 4 } = req.body;

  if (gender !== "male" && gender !== "female") {
    return res.status(400).json({
      success: false,
      message: "Gender must be either 'male' or 'female'"
    });
  }

  const plan = generatePersonalizedWorkoutPlan({
    name,
    gender,
    goal,
    experienceLevel,
    daysPerWeek
  });

  return res.status(200).json({
    success: true,
    message: `Personalized ${gender.toUpperCase()} workout plan created successfully`,
    data: plan
  });
});

export default router;
