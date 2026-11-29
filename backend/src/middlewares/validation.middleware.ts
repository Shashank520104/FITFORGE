import { Request, Response, NextFunction } from "express";

const validationMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { email, password } = req.body;

  if (!email || typeof email !== "string" || !email.includes("@")) {
    res.status(400).json({
      success: false,
      message: "Please enter a valid email address"
    });
    return;
  }

  if (!password || typeof password !== "string" || password.length < 6) {
    res.status(400).json({
      success: false,
      message: "Password must be at least 6 characters long"
    });
    return;
  }

  // Populate sensible defaults for profile fields if registering via simplified auth modal
  req.body.name =
    req.body.name && String(req.body.name).trim().length >= 2
      ? String(req.body.name).trim()
      : email.split("@")[0] || "FitForge Athlete";

  req.body.age =
    req.body.age && Number(req.body.age) >= 13 && Number(req.body.age) <= 100
      ? Number(req.body.age)
      : 24;

  const validSex = ["male", "female", "others"];
  const sexInput = req.body.sex === "other" ? "others" : req.body.sex;
  req.body.sex = validSex.includes(sexInput) ? sexInput : "male";

  req.body.weight =
    req.body.weight && Number(req.body.weight) >= 20 && Number(req.body.weight) <= 300
      ? Number(req.body.weight)
      : 70;

  req.body.height =
    req.body.height && Number(req.body.height) >= 100 && Number(req.body.height) <= 250
      ? Number(req.body.height)
      : 175;

  const validGoals = [
    "muscle_gain",
    "fat_loss",
    "powerlifting",
    "athletic_performance",
    "general_fitness"
  ];
  req.body.goal = validGoals.includes(req.body.goal)
    ? req.body.goal
    : "general_fitness";

  next();
};

export default validationMiddleware;
