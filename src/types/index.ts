export interface FoodLog {
  id: string;
  foodId: string;
  foodName: string;
  calories: number;
  amount: number;
  unit: string;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  timestamp: string;
  date: string; // YYYY-MM-DD format
  isAiGenerated?: boolean; // Flag for AI-analyzed foods
  confidence?: number; // AI confidence score (0-10)
}

export interface UserProfile {
  id: string;
  name: string;
  dailyCalorieGoal: number;
  createdAt: string;
}

export interface DailySummary {
  date: string;
  totalCalories: number;
  goalCalories: number;
  meals: {
    breakfast: number;
    lunch: number; 
    dinner: number;
    snack: number;
  };
  logs: FoodLog[];
}

export const MEAL_TYPES = ['breakfast', 'lunch', 'dinner', 'snack'] as const;
export type MealType = typeof MEAL_TYPES[number];

export const DEFAULT_DAILY_GOAL = 2000;