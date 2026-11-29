import { Router, Request, Response } from "express";
import Exercise from "../models/exercise.model.js";
import { getAllExerciseGuides, getExerciseGuideById } from "../services/exerciseVideo.service.js";

const router = Router();

// GET all exercises with 3-level video tutorials (Beginner, Intermediate, Advanced)
router.get("/", async (_req: Request, res: Response) => {
  try {
    const guides = getAllExerciseGuides();
    res.status(200).json({
      success: true,
      count: guides.length,
      message: "Exercise video guides fetched successfully for Beginner, Intermediate, and Advanced levels",
      data: guides
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error fetching exercise guides" });
  }
});

// GET specific exercise video technique by ID
router.get("/:id", (req: Request, res: Response) => {
  const id = String(req.params.id || "");
  const guide = getExerciseGuideById(id);
  if (!guide) {
    return res.status(404).json({ success: false, message: "Exercise guide not found" });
  }
  return res.status(200).json({
    success: true,
    data: guide
  });
});

// POST to create custom exercise
router.post("/", async (req: Request, res: Response) => {
  try {
    const exercise = await Exercise.create(req.body);
    res.status(201).json({
      success: true,
      message: "Exercise created successfully",
      data: exercise
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
});

export default router;
