import { Router, Request, Response } from "express";
import {
  getAllIndianFoods,
  generateDesiMealPlan,
  analyzeMealImageAndDescription,
  SAMPLE_MEAL_PRESETS
} from "../services/indianNutrition.service.js";

const router = Router();

// GET /api/v1/nutrition/foods?search=paneer
router.get("/foods", (req: Request, res: Response) => {
  const search = req.query.search as string;
  const foods = getAllIndianFoods(search);

  res.status(200).json({
    success: true,
    count: foods.length,
    message: "Indian nutrition items fetched successfully",
    data: foods
  });
});

// POST /api/v1/nutrition/desi-meal-plan
router.post("/desi-meal-plan", (req: Request, res: Response) => {
  const { calories = 2000, isVegetarian = true } = req.body;
  const plan = generateDesiMealPlan(Number(calories), Boolean(isVegetarian));

  res.status(200).json({
    success: true,
    message: "Personalized Indian meal plan generated successfully",
    data: plan
  });
});

// GET /api/v1/nutrition/sample-presets
router.get("/sample-presets", (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    data: SAMPLE_MEAL_PRESETS
  });
});

// POST /api/v1/nutrition/analyze-meal-image
router.post("/analyze-meal-image", (req: Request, res: Response) => {
  const { image, mealHint, sampleId } = req.body || {};
  const analysis = analyzeMealImageAndDescription({ image, mealHint, sampleId });

  res.status(200).json({
    success: true,
    message: "AI Vision analysis completed successfully",
    data: analysis
  });
});

export default router;
