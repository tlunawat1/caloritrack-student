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
  // Rice & Grains
  { id: "basmati-rice", name: "Basmati Rice (cooked)", calories_per_100g: 121, category: "grains", common_serving: { amount: 1, unit: "bowl (150g)", calories: 182 } },
  { id: "jeera-rice", name: "Jeera Rice", calories_per_100g: 140, category: "grains", common_serving: { amount: 1, unit: "bowl (150g)", calories: 210 } },
  { id: "biryani-veg", name: "Vegetable Biryani", calories_per_100g: 180, category: "main-course", common_serving: { amount: 1, unit: "plate (200g)", calories: 360 } },
  { id: "pulao", name: "Vegetable Pulao", calories_per_100g: 165, category: "main-course", common_serving: { amount: 1, unit: "bowl (150g)", calories: 248 } },
  { id: "quinoa", name: "Quinoa (cooked)", calories_per_100g: 120, category: "grains", common_serving: { amount: 1, unit: "bowl (100g)", calories: 120 } },
  
  // Rotis & Breads
  { id: "chapati", name: "Chapati/Roti", calories_per_100g: 297, category: "breads", common_serving: { amount: 1, unit: "piece (30g)", calories: 89 } },
  { id: "naan", name: "Plain Naan", calories_per_100g: 310, category: "breads", common_serving: { amount: 1, unit: "piece (80g)", calories: 248 } },
  { id: "paratha", name: "Aloo Paratha", calories_per_100g: 320, category: "breads", common_serving: { amount: 1, unit: "piece (100g)", calories: 320 } },
  { id: "puri", name: "Puri", calories_per_100g: 408, category: "breads", common_serving: { amount: 1, unit: "piece (15g)", calories: 61 } },
  { id: "bhatura", name: "Bhatura", calories_per_100g: 290, category: "breads", common_serving: { amount: 1, unit: "piece (80g)", calories: 232 } },
  
  // Dal & Lentils
  { id: "dal-tadka", name: "Dal Tadka", calories_per_100g: 104, category: "dal-lentils", common_serving: { amount: 1, unit: "bowl (150g)", calories: 156 } },
  { id: "dal-makhani", name: "Dal Makhani", calories_per_100g: 142, category: "dal-lentils", common_serving: { amount: 1, unit: "bowl (150g)", calories: 213 } },
  { id: "moong-dal", name: "Moong Dal", calories_per_100g: 98, category: "dal-lentils", common_serving: { amount: 1, unit: "bowl (150g)", calories: 147 } },
  { id: "chana-dal", name: "Chana Dal", calories_per_100g: 160, category: "dal-lentils", common_serving: { amount: 1, unit: "bowl (150g)", calories: 240 } },
  { id: "rajma", name: "Rajma (Kidney Bean Curry)", calories_per_100g: 127, category: "dal-lentils", common_serving: { amount: 1, unit: "bowl (150g)", calories: 191 } },
  { id: "chole", name: "Chole (Chickpea Curry)", calories_per_100g: 164, category: "dal-lentils", common_serving: { amount: 1, unit: "bowl (150g)", calories: 246 } },
  
  // Vegetables
  { id: "palak-paneer", name: "Palak Paneer", calories_per_100g: 153, category: "vegetables", common_serving: { amount: 1, unit: "bowl (150g)", calories: 230 } },
  { id: "aloo-gobi", name: "Aloo Gobi", calories_per_100g: 89, category: "vegetables", common_serving: { amount: 1, unit: "bowl (150g)", calories: 134 } },
  { id: "bhindi", name: "Bhindi Masala (Okra)", calories_per_100g: 95, category: "vegetables", common_serving: { amount: 1, unit: "bowl (150g)", calories: 143 } },
  { id: "baingan-bharta", name: "Baingan Bharta", calories_per_100g: 88, category: "vegetables", common_serving: { amount: 1, unit: "bowl (150g)", calories: 132 } },
  { id: "mix-veg", name: "Mixed Vegetable Curry", calories_per_100g: 76, category: "vegetables", common_serving: { amount: 1, unit: "bowl (150g)", calories: 114 } },
  { id: "kadai-paneer", name: "Kadai Paneer", calories_per_100g: 168, category: "vegetables", common_serving: { amount: 1, unit: "bowl (150g)", calories: 252 } },
  
  // South Indian
  { id: "idli", name: "Idli", calories_per_100g: 58, category: "south-indian", common_serving: { amount: 2, unit: "pieces (60g)", calories: 35 } },
  { id: "dosa", name: "Plain Dosa", calories_per_100g: 133, category: "south-indian", common_serving: { amount: 1, unit: "piece (120g)", calories: 160 } },
  { id: "masala-dosa", name: "Masala Dosa", calories_per_100g: 151, category: "south-indian", common_serving: { amount: 1, unit: "piece (200g)", calories: 302 } },
  { id: "uttapam", name: "Vegetable Uttapam", calories_per_100g: 145, category: "south-indian", common_serving: { amount: 1, unit: "piece (150g)", calories: 218 } },
  { id: "vada", name: "Medu Vada", calories_per_100g: 202, category: "south-indian", common_serving: { amount: 1, unit: "piece (50g)", calories: 101 } },
  { id: "upma", name: "Upma", calories_per_100g: 89, category: "south-indian", common_serving: { amount: 1, unit: "bowl (150g)", calories: 134 } },
  
  // Snacks & Street Food
  { id: "samosa", name: "Samosa", calories_per_100g: 262, category: "snacks", common_serving: { amount: 1, unit: "piece (50g)", calories: 131 } },
  { id: "pakora", name: "Mixed Pakora", calories_per_100g: 213, category: "snacks", common_serving: { amount: 3, unit: "pieces (60g)", calories: 128 } },
  { id: "dhokla", name: "Dhokla", calories_per_100g: 152, category: "snacks", common_serving: { amount: 2, unit: "pieces (80g)", calories: 122 } },
  { id: "pani-puri", name: "Pani Puri", calories_per_100g: 329, category: "snacks", common_serving: { amount: 6, unit: "pieces (60g)", calories: 197 } },
  { id: "bhel-puri", name: "Bhel Puri", calories_per_100g: 287, category: "snacks", common_serving: { amount: 1, unit: "plate (100g)", calories: 287 } },
  { id: "aloo-tikki", name: "Aloo Tikki", calories_per_100g: 180, category: "snacks", common_serving: { amount: 1, unit: "piece (50g)", calories: 90 } },
  
  // Dairy Products
  { id: "paneer", name: "Fresh Paneer", calories_per_100g: 265, category: "dairy", common_serving: { amount: 1, unit: "cube (50g)", calories: 133 } },
  { id: "lassi-sweet", name: "Sweet Lassi", calories_per_100g: 85, category: "dairy", common_serving: { amount: 1, unit: "glass (200ml)", calories: 170 } },
  { id: "curd", name: "Curd/Yogurt", calories_per_100g: 98, category: "dairy", common_serving: { amount: 1, unit: "bowl (100g)", calories: 98 } },
  { id: "buttermilk", name: "Buttermilk (Chaas)", calories_per_100g: 40, category: "dairy", common_serving: { amount: 1, unit: "glass (200ml)", calories: 80 } },
  { id: "milk", name: "Buffalo Milk", calories_per_100g: 97, category: "dairy", common_serving: { amount: 1, unit: "glass (200ml)", calories: 194 } },
  
  // Sweets & Desserts
  { id: "gulab-jamun", name: "Gulab Jamun", calories_per_100g: 387, category: "sweets", common_serving: { amount: 1, unit: "piece (30g)", calories: 116 } },
  { id: "rasgulla", name: "Rasgulla", calories_per_100g: 186, category: "sweets", common_serving: { amount: 1, unit: "piece (40g)", calories: 74 } },
  { id: "kheer", name: "Rice Kheer", calories_per_100g: 97, category: "sweets", common_serving: { amount: 1, unit: "bowl (100g)", calories: 97 } },
  { id: "halwa", name: "Carrot Halwa", calories_per_100g: 241, category: "sweets", common_serving: { amount: 1, unit: "bowl (100g)", calories: 241 } },
  { id: "laddu", name: "Besan Laddu", calories_per_100g: 413, category: "sweets", common_serving: { amount: 1, unit: "piece (30g)", calories: 124 } },
  
  // Fruits (Indian)
  { id: "mango", name: "Mango", calories_per_100g: 60, category: "fruits", common_serving: { amount: 1, unit: "medium (200g)", calories: 120 } },
  { id: "banana", name: "Banana", calories_per_100g: 89, category: "fruits", common_serving: { amount: 1, unit: "medium (118g)", calories: 105 } },
  { id: "apple", name: "Apple", calories_per_100g: 52, category: "fruits", common_serving: { amount: 1, unit: "medium (182g)", calories: 95 } },
  { id: "pomegranate", name: "Pomegranate", calories_per_100g: 83, category: "fruits", common_serving: { amount: 1, unit: "cup (87g)", calories: 72 } },
  { id: "papaya", name: "Papaya", calories_per_100g: 43, category: "fruits", common_serving: { amount: 1, unit: "cup (140g)", calories: 60 } },
  { id: "grapes", name: "Grapes", calories_per_100g: 62, category: "fruits", common_serving: { amount: 1, unit: "cup (92g)", calories: 57 } },
  
  // Beverages
  { id: "chai", name: "Masala Chai", calories_per_100g: 41, category: "beverages", common_serving: { amount: 1, unit: "cup (150ml)", calories: 62 } },
  { id: "filter-coffee", name: "Filter Coffee", calories_per_100g: 45, category: "beverages", common_serving: { amount: 1, unit: "cup (150ml)", calories: 68 } },
  { id: "nimbu-paani", name: "Nimbu Paani (Lemonade)", calories_per_100g: 25, category: "beverages", common_serving: { amount: 1, unit: "glass (200ml)", calories: 50 } },
  { id: "coconut-water", name: "Fresh Coconut Water", calories_per_100g: 19, category: "beverages", common_serving: { amount: 1, unit: "glass (240ml)", calories: 46 } },
  { id: "sugarcane-juice", name: "Sugarcane Juice", calories_per_100g: 269, category: "beverages", common_serving: { amount: 1, unit: "glass (250ml)", calories: 673 } },
  
  // Dry Fruits & Nuts
  { id: "almonds", name: "Almonds (Badam)", calories_per_100g: 579, category: "nuts", common_serving: { amount: 10, unit: "pieces (12g)", calories: 69 } },
  { id: "cashews", name: "Cashews (Kaju)", calories_per_100g: 553, category: "nuts", common_serving: { amount: 10, unit: "pieces (15g)", calories: 83 } },
  { id: "pistachios", name: "Pistachios (Pista)", calories_per_100g: 560, category: "nuts", common_serving: { amount: 15, unit: "pieces (15g)", calories: 84 } },
  { id: "walnuts", name: "Walnuts (Akhrot)", calories_per_100g: 654, category: "nuts", common_serving: { amount: 5, unit: "halves (14g)", calories: 92 } },
  { id: "dates", name: "Dates (Khajoor)", calories_per_100g: 277, category: "fruits", common_serving: { amount: 3, unit: "pieces (21g)", calories: 58 } },
  { id: "raisins", name: "Raisins (Kishmish)", calories_per_100g: 299, category: "fruits", common_serving: { amount: 1, unit: "tbsp (9g)", calories: 27 } }
];

export const FOOD_CATEGORIES = [
  "grains",
  "breads",
  "dal-lentils",
  "vegetables",
  "south-indian",
  "main-course",
  "snacks",
  "dairy",
  "sweets",
  "fruits",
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