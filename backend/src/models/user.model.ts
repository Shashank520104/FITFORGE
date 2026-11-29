import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
      select: false
    },

    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 50
    },

    age: {
      type: Number,
      required: true,
      min: 13,
      max: 100
    },

    sex: {
      type: String,
      required: true,
      enum: ["male", "female", "others"]
    },

    weight: {
      type: Number,
      required: true,
      min: 20,
      max: 300
    },

    height: {
      type: Number,
      required: true,
      min: 100,
      max: 300
    },

    goal: {
      type: String,
      required: true,
      enum: [
        "muscle_gain",
        "fat_loss",
        "powerlifting",
        "athletic_performance",
        "general_fitness"
      ]
    },

    role: {
      type: String,
      enum: ["user", "trainer", "admin"],
      default: "user"
    },

    avatarUrl: {
      type: String,
      default: ""
    },

    bio: {
      type: String,
      default: ""
    },

    discipline: {
      type: String,
      enum: ["powerlifting", "weightlifting", "bodybuilding", "general_fitness"],
      default: "powerlifting"
    },

    equippedBadge: {
      type: String,
      default: "Century Bench"
    },

    city: {
      type: String,
      default: "Pune"
    },

    state: {
      type: String,
      default: "Maharashtra"
    },

    squatPR: {
      type: Number,
      default: 140
    },

    benchPR: {
      type: Number,
      default: 100
    },

    deadliftPR: {
      type: Number,
      default: 180
    },

    snatchPR: {
      type: Number,
      default: 75
    },

    cleanJerkPR: {
      type: Number,
      default: 95
    },

    streakDays: {
      type: Number,
      default: 14
    },

    totalVolumeKg: {
      type: Number,
      default: 48500
    }
  },
  {
    timestamps: true
  }
);

userSchema.index({ goal: 1 });
userSchema.index({ goal: 1, sex: 1 });

const User = mongoose.model("User", userSchema);

export default User;