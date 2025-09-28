export interface FoodItem {
  id: string;
  name: string;
  calories_per_100g: number;
  category: string;
  common_serving?: {
    amount: number;
    unit: string;
    calories: number;
  };
}

export const SAMPLE_FOODS: FoodItem[] = [
  // Fruits
  { id: "apple", name: "Apple", calories_per_100g: 52, category: "fruits", common_serving: { amount: 1, unit: "medium (182g)", calories: 95 } },
  { id: "banana", name: "Banana", calories_per_100g: 89, category: "fruits", common_serving: { amount: 1, unit: "medium (118g)", calories: 105 } },
  { id: "orange", name: "Orange", calories_per_100g: 47, category: "fruits", common_serving: { amount: 1, unit: "medium (154g)", calories: 62 } },
  { id: "grapes", name: "Grapes", calories_per_100g: 62, category: "fruits", common_serving: { amount: 1, unit: "cup (151g)", calories: 94 } },
  { id: "strawberries", name: "Strawberries", calories_per_100g: 32, category: "fruits", common_serving: { amount: 1, unit: "cup (152g)", calories: 49 } },
  
  // Vegetables
  { id: "broccoli", name: "Broccoli", calories_per_100g: 34, category: "vegetables", common_serving: { amount: 1, unit: "cup (91g)", calories: 31 } },
  { id: "carrots", name: "Carrots", calories_per_100g: 41, category: "vegetables", common_serving: { amount: 1, unit: "medium (61g)", calories: 25 } },
  { id: "spinach", name: "Spinach", calories_per_100g: 23, category: "vegetables", common_serving: { amount: 1, unit: "cup (30g)", calories: 7 } },
  { id: "tomato", name: "Tomato", calories_per_100g: 18, category: "vegetables", common_serving: { amount: 1, unit: "medium (123g)", calories: 22 } },
  { id: "lettuce", name: "Lettuce", calories_per_100g: 15, category: "vegetables", common_serving: { amount: 1, unit: "cup (36g)", calories: 5 } },
  
  // Proteins
  { id: "chicken-breast", name: "Chicken Breast", calories_per_100g: 165, category: "proteins", common_serving: { amount: 1, unit: "piece (85g)", calories: 140 } },
  { id: "salmon", name: "Salmon", calories_per_100g: 208, category: "proteins", common_serving: { amount: 1, unit: "fillet (150g)", calories: 312 } },
  { id: "eggs", name: "Eggs", calories_per_100g: 155, category: "proteins", common_serving: { amount: 1, unit: "large (50g)", calories: 78 } },
  { id: "ground-beef", name: "Ground Beef (85% lean)", calories_per_100g: 250, category: "proteins", common_serving: { amount: 1, unit: "patty (85g)", calories: 213 } },
  { id: "tofu", name: "Tofu", calories_per_100g: 76, category: "proteins", common_serving: { amount: 1, unit: "slice (84g)", calories: 64 } },
  
  // Grains & Carbs
  { id: "white-rice", name: "White Rice (cooked)", calories_per_100g: 130, category: "grains", common_serving: { amount: 1, unit: "cup (158g)", calories: 205 } },
  { id: "brown-rice", name: "Brown Rice (cooked)", calories_per_100g: 112, category: "grains", common_serving: { amount: 1, unit: "cup (195g)", calories: 218 } },
  { id: "pasta", name: "Pasta (cooked)", calories_per_100g: 131, category: "grains", common_serving: { amount: 1, unit: "cup (140g)", calories: 183 } },
  { id: "bread", name: "Whole Wheat Bread", calories_per_100g: 247, category: "grains", common_serving: { amount: 1, unit: "slice (28g)", calories: 69 } },
  { id: "oatmeal", name: "Oatmeal (cooked)", calories_per_100g: 68, category: "grains", common_serving: { amount: 1, unit: "cup (234g)", calories: 159 } },
  
  // Dairy
  { id: "milk", name: "Milk (2%)", calories_per_100g: 50, category: "dairy", common_serving: { amount: 1, unit: "cup (244g)", calories: 122 } },
  { id: "cheese", name: "Cheddar Cheese", calories_per_100g: 403, category: "dairy", common_serving: { amount: 1, unit: "slice (28g)", calories: 113 } },
  { id: "yogurt", name: "Greek Yogurt (plain)", calories_per_100g: 59, category: "dairy", common_serving: { amount: 1, unit: "container (170g)", calories: 100 } },
  
  // Snacks & Fast Food
  { id: "pizza", name: "Pizza (cheese)", calories_per_100g: 266, category: "fast-food", common_serving: { amount: 1, unit: "slice (107g)", calories: 285 } },
  { id: "hamburger", name: "Hamburger", calories_per_100g: 295, category: "fast-food", common_serving: { amount: 1, unit: "burger (150g)", calories: 443 } },
  { id: "french-fries", name: "French Fries", calories_per_100g: 365, category: "fast-food", common_serving: { amount: 1, unit: "medium (115g)", calories: 420 } },
  { id: "potato-chips", name: "Potato Chips", calories_per_100g: 536, category: "snacks", common_serving: { amount: 1, unit: "bag (28g)", calories: 150 } },
  
  // Beverages
  { id: "soda", name: "Cola Soda", calories_per_100g: 41, category: "beverages", common_serving: { amount: 1, unit: "can (355ml)", calories: 145 } },
  { id: "orange-juice", name: "Orange Juice", calories_per_100g: 45, category: "beverages", common_serving: { amount: 1, unit: "glass (248ml)", calories: 112 } },
  { id: "coffee", name: "Coffee (black)", calories_per_100g: 1, category: "beverages", common_serving: { amount: 1, unit: "cup (240ml)", calories: 2 } },
  
  // Nuts & Seeds
  { id: "almonds", name: "Almonds", calories_per_100g: 579, category: "nuts", common_serving: { amount: 1, unit: "handful (28g)", calories: 162 } },
  { id: "peanut-butter", name: "Peanut Butter", calories_per_100g: 588, category: "nuts", common_serving: { amount: 2, unit: "tbsp (32g)", calories: 188 } }
];

export const FOOD_CATEGORIES = [
  "fruits",
  "vegetables", 
  "proteins",
  "grains",
  "dairy",
  "fast-food",
  "snacks",
  "beverages",
  "nuts"
] as const;

export type FoodCategory = typeof FOOD_CATEGORIES[number];

export function searchFoods(query: string, limit: number = 10): FoodItem[] {
  if (!query.trim()) return [];
  
  const lowercaseQuery = query.toLowerCase();
  return SAMPLE_FOODS
    .filter(food => 
      food.name.toLowerCase().includes(lowercaseQuery) ||
      food.category.toLowerCase().includes(lowercaseQuery)
    )
    .slice(0, limit);
}