// Subscription & 7-Day Free Trial Service (Freemium Model)

export interface SubscriptionPlan {
  id: string;
  name: string;
  priceINR: number;
  billingPeriod: string;
  features: string[];
  isRecommended?: boolean;
}

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: "free-tier",
    name: "FITFORGE Free",
    priceINR: 0,
    billingPeriod: "Forever Free",
    features: [
      "Access to standard workout logging",
      "Basic Indian food calories and macro search",
      "Standard weight progression chart",
      "Community exercises library"
    ]
  },
  {
    id: "pro-monthly",
    name: "FITFORGE Pro (Monthly)",
    priceINR: 199,
    billingPeriod: "per month",
    isRecommended: true,
    features: [
      "7-Day 100% Free Trial with 1-click Autopay",
      "Beginner, Intermediate & Advanced Video Guides",
      "Personalized Gender-Specific AI Workout Splits (Men vs Women)",
      "Women's Hormonal Cycle-Syncing (Workouts + Pain-relief diet)",
      "24/7 AI Personal Fitness & Nutrition Coach",
      "WhatsApp Daily Habit & Streak Reminders",
      "1RM Brzycki Automatic Peak Strength Analytics"
    ]
  },
  {
    id: "pro-annual",
    name: "FITFORGE Pro (Annual Pass)",
    priceINR: 1499,
    billingPeriod: "per year (Save 37%)",
    features: [
      "Everything in Pro Monthly",
      "Priority 1-on-1 AI Coach Response Time",
      "Complete Indian Regional Thali Recipe Database",
      "Dedicated WhatsApp VIP Fitness Community"
    ]
  }
];

export function getSubscriptionPlans() {
  return SUBSCRIPTION_PLANS;
}

export function activateSevenDayTrial(userId: string, userEmail: string) {
  const trialStartDate = new Date();
  const trialEndDate = new Date();
  trialEndDate.setDate(trialStartDate.getDate() + 7);

  return {
    userId,
    userEmail,
    plan: "FITFORGE Pro (Monthly)",
    status: "TRIAL_ACTIVE",
    trialDaysRemaining: 7,
    trialStartedAt: trialStartDate.toISOString(),
    trialExpiresAt: trialEndDate.toISOString(),
    autopaySetup: {
      status: "MANDATE_AUTHORIZED",
      recurringAmountINR: 199,
      nextBillingDate: trialEndDate.toISOString(),
      cancellationPolicy: "Cancel anytime in 1-click before day 7 with zero charges"
    }
  };
}
