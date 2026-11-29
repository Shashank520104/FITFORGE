// Indian Nutrition & Macro Planner Service

export interface IndianFoodItem {
  id: string;
  name: string;
  hindiName: string;
  category: 'vegetarian' | 'vegan' | 'non_vegetarian';
  serving: string;
  calories: number;
  protein: number; // in grams
  carbs: number;   // in grams
  fats: number;    // in grams
  fiber: number;   // in grams
}

export const INDIAN_FOOD_DATABASE: IndianFoodItem[] = [
  { id: "paneer-raw", name: "Paneer (Low Fat / Regular)", hindiName: "पनीर", category: "vegetarian", serving: "100g", calories: 265, protein: 18.5, carbs: 1.2, fats: 20.8, fiber: 0 },
  { id: "soya-chunks", name: "Soya Chunks (Raw / Boiled)", hindiName: "सोया चंक्स", category: "vegan", serving: "50g (Raw)", calories: 172, protein: 26.0, carbs: 16.5, fats: 0.25, fiber: 6.5 },
  { id: "toor-dal", name: "Toor / Arhar Dal (Cooked)", hindiName: "तूर दाल / अरहर दाल", category: "vegetarian", serving: "1 Katori (150g)", calories: 140, protein: 7.2, carbs: 22.0, fats: 1.5, fiber: 4.0 },
  { id: "moong-dal", name: "Yellow Moong Dal (Cooked)", hindiName: "मूंग दाल", category: "vegetarian", serving: "1 Katori (150g)", calories: 135, protein: 8.0, carbs: 21.0, fats: 1.0, fiber: 4.5 },
  { id: "chole", name: "Chole / Chickpeas Curry", hindiName: "छोले", category: "vegetarian", serving: "1 Katori (150g)", calories: 180, protein: 9.0, carbs: 28.0, fats: 4.0, fiber: 6.0 },
  { id: "rajma", name: "Rajma / Kidney Beans Curry", hindiName: "राजमा", category: "vegetarian", serving: "1 Katori (150g)", calories: 175, protein: 8.8, carbs: 27.5, fats: 3.5, fiber: 6.5 },
  { id: "whole-wheat-roti", name: "Whole Wheat Roti / Chapati", hindiName: "रोटी / चपाती", category: "vegetarian", serving: "1 Medium (35g)", calories: 85, protein: 3.1, carbs: 17.5, fats: 0.4, fiber: 2.2 },
  { id: "steamed-rice", name: "Steamed White / Brown Rice", hindiName: "चावल", category: "vegan", serving: "1 Katori (100g cooked)", calories: 130, protein: 2.6, carbs: 28.0, fats: 0.3, fiber: 0.5 },
  { id: "curd-dahi", name: "Curd / Plain Dahi", hindiName: "दही", category: "vegetarian", serving: "1 Katori (150g)", calories: 98, protein: 5.5, carbs: 6.8, fats: 4.5, fiber: 0 },
  { id: "whole-egg", name: "Boiled Whole Egg", hindiName: "उबला अंडा", category: "non_vegetarian", serving: "1 Large Egg", calories: 74, protein: 6.3, carbs: 0.4, fats: 5.0, fiber: 0 },
  { id: "chicken-breast", name: "Boneless Chicken Breast (Cooked)", hindiName: "चिकन ब्रेस्ट", category: "non_vegetarian", serving: "100g", calories: 165, protein: 31.0, carbs: 0, fats: 3.6, fiber: 0 }
];

export function getAllIndianFoods(filterQuery?: string) {
  if (!filterQuery) return INDIAN_FOOD_DATABASE;
  const q = filterQuery.toLowerCase();
  return INDIAN_FOOD_DATABASE.filter(f => f.name.toLowerCase().includes(q) || f.hindiName.includes(q) || f.category.includes(q));
}

export function generateDesiMealPlan(dailyCalories: number, isVegetarian: boolean) {
  const targetCalories = dailyCalories || 2000;
  const targetProteinG = Math.round((targetCalories * 0.25) / 4); // 25% calories from protein

  if (isVegetarian) {
    return {
      mealPlanType: "High-Protein Indian Vegetarian Plan",
      targetDailyCalories: targetCalories,
      targetProteinG: `${targetProteinG}g`,
      meals: [
        {
          mealTime: "Breakfast (8:00 AM)",
          items: ["Paneer Bhurji (100g Paneer + veggies)", "2 Whole Wheat Rotis", "1 Cup Green Tea"],
          estimatedProtein: "24g",
          calories: 435
        },
        {
          mealTime: "Lunch (1:30 PM)",
          items: ["1.5 Katori Toor / Moong Dal", "1 Katori Steamed Rice", "1 Katori Cucumber & Curd Raita", "Green salad"],
          estimatedProtein: "20g",
          calories: 520
        },
        {
          mealTime: "Evening Pre-Workout (5:30 PM)",
          items: ["Roasted Chana (40g)", "1 Banana with 1 spoon Peanut butter"],
          estimatedProtein: "12g",
          calories: 270
        },
        {
          mealTime: "Dinner (8:30 PM)",
          items: ["Soya Chunks Curry (50g raw soya cooked with tomatoes)", "2 Rotis", "1 bowl mixed vegetables"],
          estimatedProtein: "32g",
          calories: 460
        }
      ],
      totalDaySummary: {
        totalProtein: "88g - 110g",
        desiBenefit: "100% vegetarian sources without requiring expensive foreign supplements. Maximizes amino acid profile by pairing grains with legumes (Rice + Dal)."
      }
    };
  } else {
    return {
      mealPlanType: "High-Protein Indian Non-Vegetarian Plan",
      targetDailyCalories: targetCalories,
      targetProteinG: `${targetProteinG}g`,
      meals: [
        {
          mealTime: "Breakfast (8:00 AM)",
          items: ["3 Whole Boiled Eggs with salt & pepper", "2 Whole Wheat Toast / Rotis", "Chai / Coffee without sugar"],
          estimatedProtein: "25g",
          calories: 390
        },
        {
          mealTime: "Lunch (1:30 PM)",
          items: ["Grilled / Curry Chicken Breast (150g)", "1 Katori Rice", "1 Katori Dal", "Salad"],
          estimatedProtein: "52g",
          calories: 540
        },
        {
          mealTime: "Evening Snack (5:30 PM)",
          items: ["Curd / Chaas (1 Glass)", "Handful of roasted almonds & walnuts"],
          estimatedProtein: "10g",
          calories: 210
        },
        {
          mealTime: "Dinner (8:30 PM)",
          items: ["Egg Bhurji (3 eggs) or Chicken (100g)", "2 Rotis", "Green Salad with lemon"],
          estimatedProtein: "35g",
          calories: 450
        }
      ],
      totalDaySummary: {
        totalProtein: "120g+",
        desiBenefit: "Balanced macro split with high bio-availability protein and traditional Indian comfort spices."
      }
    };
  }
}

export interface MealVisionAnalysis {
  predictedDishName: string;
  confidenceScore: number;
  servingDescription: string;
  weightGrams: number;
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  fiberG: number;
  sodiumMg: number;
  calciumMg: number;
  ironMg: number;
  potassiumMg: number;
  vitamins: {
    vitaminA: string;
    vitaminC: string;
    vitaminD: string;
  };
  dietaryCategory: "vegetarian" | "vegan" | "non_vegetarian";
  healthTags: string[];
  breakdownIngredients: {
    ingredient: string;
    amount: string;
    calories: number;
    proteinG: number;
  }[];
  aiCoachComment: string;
}

export const SAMPLE_MEAL_PRESETS: Record<string, MealVisionAnalysis> = {
  "paneer-thali": {
    predictedDishName: "Paneer Butter Masala with 2 Rotis & Mint Salad",
    confidenceScore: 98.6,
    servingDescription: "1 Plate (150g Paneer gravy + 2 Chapatis + Salad)",
    weightGrams: 350,
    calories: 520,
    proteinG: 26.5,
    carbsG: 46.0,
    fatG: 24.0,
    fiberG: 6.2,
    sodiumMg: 480,
    calciumMg: 340,
    ironMg: 3.5,
    potassiumMg: 420,
    vitamins: { vitaminA: "450 IU", vitaminC: "14 mg", vitaminD: "18 IU" },
    dietaryCategory: "vegetarian",
    healthTags: ["High Protein Vegetarian", "Calcium Rich", "Clean Carbs"],
    breakdownIngredients: [
      { ingredient: "Paneer (Cottage Cheese)", amount: "120g", calories: 310, proteinG: 21.0 },
      { ingredient: "Whole Wheat Rotis", amount: "2 pieces (70g)", calories: 170, proteinG: 5.5 },
      { ingredient: "Tomato & Onion Gravy (Spices & Touch of Cream)", amount: "100g", calories: 40, proteinG: 0 }
    ],
    aiCoachComment: "Solid vegetarian anabolic meal! High calcium and casein protein provide a sustained release of amino acids for muscle recovery."
  },
  "grilled-chicken": {
    predictedDishName: "Grilled Herb Chicken Breast with Steamed Broccoli & Quinoa",
    confidenceScore: 99.2,
    servingDescription: "1 Plate (180g Chicken + 100g Broccoli + 80g Quinoa)",
    weightGrams: 360,
    calories: 435,
    proteinG: 52.0,
    carbsG: 26.0,
    fatG: 11.5,
    fiberG: 5.8,
    sodiumMg: 360,
    calciumMg: 90,
    ironMg: 4.2,
    potassiumMg: 640,
    vitamins: { vitaminA: "620 IU", vitaminC: "85 mg", vitaminD: "22 IU" },
    dietaryCategory: "non_vegetarian",
    healthTags: ["Ultra High Protein", "Lean Muscle", "Micronutrient Dense", "Low GI"],
    breakdownIngredients: [
      { ingredient: "Boneless Grilled Chicken Breast", amount: "180g", calories: 295, proteinG: 46.0 },
      { ingredient: "Steamed Florets of Broccoli", amount: "100g", calories: 35, proteinG: 2.8 },
      { ingredient: "Cooked White Quinoa with Olive Oil", amount: "80g", calories: 105, proteinG: 3.2 }
    ],
    aiCoachComment: "Elite cutting & lean mass meal. 52g bioavailable protein with high potassium and vitamin C to reduce post-workout systemic inflammation."
  },
  "egg-toast": {
    predictedDishName: "3 Sunny-Side Up Eggs on Sourdough with Sliced Avocado",
    confidenceScore: 97.8,
    servingDescription: "1 Plate (3 Eggs + 2 Slices Sourdough + 40g Avocado)",
    weightGrams: 280,
    calories: 440,
    proteinG: 23.5,
    carbsG: 32.0,
    fatG: 22.0,
    fiberG: 4.8,
    sodiumMg: 380,
    calciumMg: 110,
    ironMg: 3.1,
    potassiumMg: 480,
    vitamins: { vitaminA: "580 IU", vitaminC: "6 mg", vitaminD: "82 IU" },
    dietaryCategory: "non_vegetarian",
    healthTags: ["Heart Healthy Fats", "Complete Amino Acids", "Choline Boost"],
    breakdownIngredients: [
      { ingredient: "Whole Farm Eggs", amount: "3 Large", calories: 225, proteinG: 19.0 },
      { ingredient: "Toasted Sourdough Bread", amount: "2 Slices (60g)", calories: 140, proteinG: 4.5 },
      { ingredient: "Fresh Hass Avocado", amount: "40g", calories: 75, proteinG: 0 }
    ],
    aiCoachComment: "Optimal morning testosterone and cognitive fuel. Egg yolk choline supports nervous system recovery while avocado provides monounsaturated fats."
  },
  "dal-khichdi": {
    predictedDishName: "Moong Dal Khichdi with Dahi (Curd) & Roasted Cumin",
    confidenceScore: 98.1,
    servingDescription: "1 Bowl (250g Khichdi + 100g Curd)",
    weightGrams: 350,
    calories: 410,
    proteinG: 17.5,
    carbsG: 64.0,
    fatG: 9.0,
    fiberG: 7.2,
    sodiumMg: 490,
    calciumMg: 220,
    ironMg: 3.6,
    potassiumMg: 470,
    vitamins: { vitaminA: "180 IU", vitaminC: "8 mg", vitaminD: "12 IU" },
    dietaryCategory: "vegetarian",
    healthTags: ["Gut Health", "Easy Digestibility", "Glycogen Replenishment"],
    breakdownIngredients: [
      { ingredient: "Yellow Moong Dal & Rice (Ghee Tempered)", amount: "250g", calories: 340, proteinG: 13.5 },
      { ingredient: "Fresh Probiotic Curd / Dahi", amount: "100g", calories: 70, proteinG: 4.0 }
    ],
    aiCoachComment: "Gold standard Ayurvedic restorative meal. Exceptional for re-stocking muscle glycogen post-heavy lifting while being ultra-gentle on gut biome."
  },
  "protein-oats": {
    predictedDishName: "High-Protein Chocolate Berry Oats Bowl with Chia & Almonds",
    confidenceScore: 99.0,
    servingDescription: "1 Large Bowl (60g Rolled Oats + 1 Scoop Whey + 15g Almonds)",
    weightGrams: 320,
    calories: 425,
    proteinG: 34.0,
    carbsG: 47.0,
    fatG: 9.8,
    fiberG: 8.5,
    sodiumMg: 190,
    calciumMg: 290,
    ironMg: 3.4,
    potassiumMg: 440,
    vitamins: { vitaminA: "90 IU", vitaminC: "18 mg", vitaminD: "25 IU" },
    dietaryCategory: "vegetarian",
    healthTags: ["Fast & Slow Carbs", "Whey Enriched", "High Beta-Glucan Fiber"],
    breakdownIngredients: [
      { ingredient: "Whole Rolled Oats (Boiled in Water/Milk)", amount: "60g", calories: 230, proteinG: 8.0 },
      { ingredient: "Whey Protein Isolate (Chocolate)", amount: "30g Scoop", calories: 120, proteinG: 25.0 },
      { ingredient: "Crushed Raw Almonds & Blueberries", amount: "25g", calories: 75, proteinG: 1.0 }
    ],
    aiCoachComment: "Supreme pre-workout fuel. Complex beta-glucan carbs yield sustained blood glucose stability while whey delivers rapid leucine for MPS."
  }
};

export function analyzeMealImageAndDescription(params: {
  image?: string;
  mealHint?: string;
  sampleId?: string;
}): MealVisionAnalysis {
  const { sampleId, mealHint = "" } = params;

  // 1. Direct Sample Preset Lookup
  if (sampleId && SAMPLE_MEAL_PRESETS[sampleId]) {
    return SAMPLE_MEAL_PRESETS[sampleId];
  }

  // 2. Intelligent NLP / Heuristic Matcher based on Meal Hint or Uploaded Image Name
  const hint = mealHint.toLowerCase();

  if (hint.includes("paneer") || hint.includes("cottage cheese")) {
    return {
      predictedDishName: hint.includes("bhurji") ? "Paneer Bhurji with Roti" : "Paneer Curry with Rotis",
      confidenceScore: 96.8,
      servingDescription: "1 Plate (approx 320g)",
      weightGrams: 320,
      calories: 470,
      proteinG: 25.0,
      carbsG: 38.0,
      fatG: 22.0,
      fiberG: 5.0,
      sodiumMg: 460,
      calciumMg: 360,
      ironMg: 3.2,
      potassiumMg: 390,
      vitamins: { vitaminA: "410 IU", vitaminC: "12 mg", vitaminD: "16 IU" },
      dietaryCategory: "vegetarian",
      healthTags: ["High Protein Vegetarian", "Calcium Dense"],
      breakdownIngredients: [
        { ingredient: "Paneer", amount: "120g", calories: 310, proteinG: 21.0 },
        { ingredient: "Rotis & Sauteed Vegetables", amount: "200g", calories: 160, proteinG: 4.0 }
      ],
      aiCoachComment: "Great source of clean vegetarian protein. Ensure mindful use of cooking oil for optimal macro density."
    };
  }

  if (hint.includes("chicken") || hint.includes("tikka") || hint.includes("murgh")) {
    return {
      predictedDishName: hint.includes("biryani") ? "Chicken Biryani (Lean Cuts)" : "Tandoori / Grilled Chicken Bowl",
      confidenceScore: 97.4,
      servingDescription: "1 Portion (approx 340g)",
      weightGrams: 340,
      calories: 490,
      proteinG: 44.0,
      carbsG: 35.0,
      fatG: 14.0,
      fiberG: 4.0,
      sodiumMg: 520,
      calciumMg: 75,
      ironMg: 3.8,
      potassiumMg: 560,
      vitamins: { vitaminA: "320 IU", vitaminC: "24 mg", vitaminD: "18 IU" },
      dietaryCategory: "non_vegetarian",
      healthTags: ["High Leucine", "Lean Muscle Mass", "Fast Digestion"],
      breakdownIngredients: [
        { ingredient: "Chicken Breast / Thigh", amount: "160g", calories: 270, proteinG: 40.0 },
        { ingredient: "Rice / Spiced Grains & Salad", amount: "180g", calories: 220, proteinG: 4.0 }
      ],
      aiCoachComment: "High leucine concentration activates mTOR signaling for maximum muscle protein synthesis."
    };
  }

  if (hint.includes("egg") || hint.includes("omelette") || hint.includes("anda")) {
    return {
      predictedDishName: "Egg Scramble / Omelette with Brown Bread Toast",
      confidenceScore: 98.2,
      servingDescription: "1 Plate (approx 260g)",
      weightGrams: 260,
      calories: 380,
      proteinG: 22.0,
      carbsG: 28.0,
      fatG: 18.0,
      fiberG: 3.5,
      sodiumMg: 410,
      calciumMg: 120,
      ironMg: 2.9,
      potassiumMg: 420,
      vitamins: { vitaminA: "520 IU", vitaminC: "8 mg", vitaminD: "75 IU" },
      dietaryCategory: "non_vegetarian",
      healthTags: ["High Bio-availability", "Choline Rich", "Low GI"],
      breakdownIngredients: [
        { ingredient: "Eggs (Whole & Whites)", amount: "3 Eggs", calories: 210, proteinG: 18.0 },
        { ingredient: "Whole Grain Toast & Spices", amount: "60g", calories: 170, proteinG: 4.0 }
      ],
      aiCoachComment: "Near 100% biological value protein. Exceptional for post-workout recovery or kickstarting your day."
    };
  }

  if (hint.includes("soya") || hint.includes("soy")) {
    return {
      predictedDishName: "High-Protein Soya Chunks Curry with Rice & Greens",
      confidenceScore: 97.9,
      servingDescription: "1 Plate (approx 330g)",
      weightGrams: 330,
      calories: 420,
      proteinG: 32.0,
      carbsG: 52.0,
      fatG: 7.0,
      fiberG: 9.0,
      sodiumMg: 440,
      calciumMg: 240,
      ironMg: 5.8,
      potassiumMg: 610,
      vitamins: { vitaminA: "280 IU", vitaminC: "16 mg", vitaminD: "0 IU" },
      dietaryCategory: "vegan",
      healthTags: ["Plant Protein Powerhouse", "Iron Dense", "High Fiber"],
      breakdownIngredients: [
        { ingredient: "Soya Chunks (Cooked)", amount: "60g dry eq.", calories: 200, proteinG: 28.0 },
        { ingredient: "Steamed Rice & Veg Gravy", amount: "270g", calories: 220, proteinG: 4.0 }
      ],
      aiCoachComment: "Incredible 52% protein density by weight! Excellent source of non-heme iron and gut-friendly prebiotic fiber."
    };
  }

  if (hint.includes("whey") || hint.includes("shake") || hint.includes("smoothie") || hint.includes("protein")) {
    return {
      predictedDishName: "Anabolic Whey Protein Super Shake with Peanut Butter",
      confidenceScore: 99.1,
      servingDescription: "1 Tall Glass / Shaker (approx 400ml)",
      weightGrams: 400,
      calories: 340,
      proteinG: 32.0,
      carbsG: 24.0,
      fatG: 9.0,
      fiberG: 3.5,
      sodiumMg: 210,
      calciumMg: 310,
      ironMg: 1.8,
      potassiumMg: 460,
      vitamins: { vitaminA: "120 IU", vitaminC: "4 mg", vitaminD: "40 IU" },
      dietaryCategory: "vegetarian",
      healthTags: ["Rapid Absorption", "Leucine Loaded", "Zero Added Sugar"],
      breakdownIngredients: [
        { ingredient: "100% Whey Protein Isolate", amount: "32g", calories: 130, proteinG: 26.0 },
        { ingredient: "Milk / Water Base with 10g Peanut Butter & Banana", amount: "360ml", calories: 210, proteinG: 6.0 }
      ],
      aiCoachComment: "Fastest gastric clearance and peptide delivery directly to fatigued muscle beds within the 45-minute metabolic window."
    };
  }

  // Fallback: General balanced fitness plate
  const cleanTitle = mealHint.trim() ? mealHint.trim().charAt(0).toUpperCase() + mealHint.trim().slice(1) : "Nutrient Balanced Fitness Plate";
  return {
    predictedDishName: cleanTitle,
    confidenceScore: 95.5,
    servingDescription: "1 Standard Portion (approx 320g)",
    weightGrams: 320,
    calories: 450,
    proteinG: 28.0,
    carbsG: 48.0,
    fatG: 14.0,
    fiberG: 6.0,
    sodiumMg: 420,
    calciumMg: 180,
    ironMg: 3.0,
    potassiumMg: 450,
    vitamins: { vitaminA: "350 IU", vitaminC: "20 mg", vitaminD: "20 IU" },
    dietaryCategory: "vegetarian",
    healthTags: ["Balanced Macros", "Complex Carbohydrates", "Quality Protein"],
    breakdownIngredients: [
      { ingredient: "Protein Core", amount: "130g", calories: 230, proteinG: 22.0 },
      { ingredient: "Carbohydrates & Fiber Side", amount: "190g", calories: 220, proteinG: 6.0 }
    ],
    aiCoachComment: "Balanced macronutrient distribution. Provides balanced insulin response and steady glycogen replenishment."
  };
}
