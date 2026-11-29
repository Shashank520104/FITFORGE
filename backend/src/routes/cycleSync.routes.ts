import { Router, Request, Response } from "express";
import { calculateCycleSync } from "../services/cycleSync.service.js";

const router = Router();

// GET /api/v1/cycle-sync?day=3
router.get("/", (req: Request, res: Response) => {
  const day = Number(req.query.day) || 1;
  const result = calculateCycleSync(day);

  res.status(200).json({
    success: true,
    message: "Female cycle-syncing recommendation generated successfully",
    data: result
  });
});

// POST /api/v1/cycle-sync/calculate
router.post("/calculate", (req: Request, res: Response) => {
  const { cycleDay = 1 } = req.body;
  const result = calculateCycleSync(Number(cycleDay));

  res.status(200).json({
    success: true,
    message: "Female cycle-syncing recommendation calculated successfully",
    data: result
  });
});

export default router;
