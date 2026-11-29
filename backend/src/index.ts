import express from "express";

import LoggerMiddleware from "./middlewares/logger.middleware.js";
import errorMiddleware from "./middlewares/error.middleware.js";

import userRoutes from "./routes/user.routes.js";
import workoutRoutes from "./routes/workout.routes.js";
import authRoutes from "./routes/auth.routes.js";
import workoutPlanRoutes from "./routes/workoutPlan.routes.js";
import exerciseRoutes from "./routes/exercise.routes.js";
import genderWorkoutRoutes from "./routes/genderWorkout.routes.js";
import cycleSyncRoutes from "./routes/cycleSync.routes.js";
import subscriptionRoutes from "./routes/subscription.routes.js";
import nutritionRoutes from "./routes/nutrition.routes.js";
import aboutRoutes from "./routes/about.routes.js";
import coachRoutes from "./routes/coach.routes.js";
import leaderboardRoutes from "./routes/leaderboard.routes.js";

import connectDB from "./config/database.js";

const app = express();

// Initialize MongoDB Atlas connection
connectDB();

// Global Middlewares
app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Access-Control-Allow-Credentials", "true");
  } else {
    res.setHeader("Access-Control-Allow-Origin", "*");
  }
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, PATCH, DELETE, OPTIONS"
  );
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Authorization, Content-Type, X-Request-ID, Accept, X-Requested-With"
  );
  res.setHeader("Access-Control-Max-Age", "86400");

  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }
  next();
});

app.use(LoggerMiddleware);
app.use(express.json({ limit: "15mb" }));
app.use(express.urlencoded({ extended: true, limit: "15mb" }));

// Base & Health Routes
app.get("/", (_req, res) => {
  res.json({
    platform: "FITFORGE API",
    status: "online",
    version: "2.0.0",
    docs: "/health",
    endpoints: {
      health: "GET /health",
      aboutUs: "GET /api/v1/about",
      exerciseVideos: "GET /api/v1/exercises",
      genderPersonalizedWorkouts: "POST /api/v1/gender-workouts/generate",
      womenCycleSync: "GET /api/v1/cycle-sync?day=3",
      subscriptions: "GET /api/v1/subscriptions/plans",
      indianNutrition: "GET /api/v1/nutrition/foods",
      desiMealPlan: "POST /api/v1/nutrition/desi-meal-plan"
    }
  });
});

app.get("/health", (_req, res) => {
  res.json({
    status: true,
    message: "FITFORGE Server is healthy",
    uptime: Math.floor(process.uptime()),
    timestamp: new Date().toISOString()
  });
});

// Production Route Registrations
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/workouts", workoutRoutes);
app.use("/api/v1/workout-plans", workoutPlanRoutes);
app.use("/api/v1/exercises", exerciseRoutes);
app.use("/api/v1/gender-workouts", genderWorkoutRoutes);
app.use("/api/v1/cycle-sync", cycleSyncRoutes);
app.use("/api/v1/subscriptions", subscriptionRoutes);
app.use("/api/v1/nutrition", nutritionRoutes);
app.use("/api/v1/about", aboutRoutes);
app.use("/api/v1/coach", coachRoutes);
app.use("/api/v1/leaderboard", leaderboardRoutes);

// 404 Route Handler
app.use((_req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

// Centralized Error Middleware
app.use(errorMiddleware);

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🚀 FITFORGE Backend Server running on port ${PORT}`);
  console.log(`🩺 Health: http://localhost:${PORT}/health`);
  console.log(`📖 About Founder: http://localhost:${PORT}/api/v1/about`);
  console.log(`🎥 Exercise Videos: http://localhost:${PORT}/api/v1/exercises`);
  console.log(`🩸 Women Cycle Sync: http://localhost:${PORT}/api/v1/cycle-sync?day=3`);
  console.log(`💳 Subscriptions & Trial: http://localhost:${PORT}/api/v1/subscriptions/plans`);
  console.log(`🥗 Indian Nutrition: http://localhost:${PORT}/api/v1/nutrition/foods`);
  console.log(`🏆 Community & Leaderboard: http://localhost:${PORT}/api/v1/leaderboard`);
  console.log(`=======================================================`);
});
