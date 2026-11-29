import { Router, Request, Response } from "express";
import { getSubscriptionPlans, activateSevenDayTrial } from "../services/subscription.service.js";

const router = Router();

// GET /api/v1/subscriptions/plans
router.get("/plans", (_req: Request, res: Response) => {
  const plans = getSubscriptionPlans();
  res.status(200).json({
    success: true,
    message: "Subscription plans fetched successfully",
    data: plans
  });
});

// POST /api/v1/subscriptions/start-trial
router.post("/start-trial", (req: Request, res: Response) => {
  const { userId = "user_demo_101", email = "shashank@fitforge.dev" } = req.body;

  const trialData = activateSevenDayTrial(userId, email);

  res.status(200).json({
    success: true,
    message: "🎉 Congratulations! Your 7-Day FitForge Pro Free Trial is now active with Autopay protection.",
    data: trialData
  });
});

export default router;
