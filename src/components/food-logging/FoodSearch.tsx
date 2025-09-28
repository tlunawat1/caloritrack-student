import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { searchFoods, FoodItem } from '@/data/foods';
import { MealType, MEAL_TYPES } from '@/types';
import { calculateCalories, generateId, getTodayString } from '@/lib/utils-calories';

interface FoodSearchProps {
  onFoodLog: (log: any) => void;
}

export function FoodSearch({ onFoodLog }: FoodSearchProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<FoodItem[]>([]);
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);
  const [amount, setAmount] = useState('1');
  const [unit, setUnit] = useState('');
  const [mealType, setMealType] = useState<MealType>('lunch');
  const [isLogging, setIsLogging] = useState(false);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.length > 1) {
      const results = searchFoods(query, 8);
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  };

  const selectFood = (food: FoodItem) => {
    setSelectedFood(food);
    setSearchResults([]);
    setSearchQuery(food.name);
    if (food.common_serving) {
      setAmount(food.common_serving.amount.toString());
      setUnit(food.common_serving.unit);
    } else {
      setAmount('100');
      setUnit('grams');
    }
  };

  const handleLogFood = async () => {
    if (!selectedFood || !amount || !unit || !mealType) return;

    setIsLogging(true);

    try {
      const calories = selectedFood.common_serving && unit === selectedFood.common_serving.unit
        ? Math.round(selectedFood.common_serving.calories * parseFloat(amount))
        : calculateCalories(selectedFood.calories_per_100g, parseFloat(amount), unit);

      const foodLog = {
        id: generateId(),
        foodId: selectedFood.id,
        foodName: selectedFood.name,
        calories,
        amount: parseFloat(amount),
        unit,
        mealType,
        timestamp: new Date().toISOString(),
        date: getTodayString(),
      };

      onFoodLog(foodLog);

      // Reset form
      setSelectedFood(null);
      setSearchQuery('');
      setAmount('1');
      setUnit('');
      setSearchResults([]);
    } catch (error) {
      console.error('Error logging food:', error);
    } finally {
      setIsLogging(false);
    }
  };

  const getEstimatedCalories = () => {
    if (!selectedFood || !amount || !unit) return 0;

    if (selectedFood.common_serving && unit === selectedFood.common_serving.unit) {
      return Math.round(selectedFood.common_serving.calories * parseFloat(amount));
    }
    
    return calculateCalories(selectedFood.calories_per_100g, parseFloat(amount), unit);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Search & Log Food</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Food Search */}
        <div className="space-y-2">
          <Label htmlFor="food-search">Search for food</Label>
          <div className="relative">
            <Input
              id="food-search"
              placeholder="Type food name (e.g., apple, chicken breast)..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
            />
            
            {searchResults.length > 0 && (
              <Card className="absolute top-full left-0 right-0 z-10 mt-1">
                <CardContent className="p-2">
                  <div className="max-h-48 overflow-y-auto">
                    {searchResults.map((food) => (
                      <Button
                        key={food.id}
                        variant="ghost"
                        className="w-full justify-start p-2 h-auto"
                        onClick={() => selectFood(food)}
                      >
                        <div className="text-left">
                          <div className="font-medium">{food.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {food.calories_per_100g} cal/100g
                            {food.common_serving && (
                              <span> • {food.common_serving.calories} cal per {food.common_serving.unit}</span>
                            )}
                          </div>
                        </div>
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {selectedFood && (
          <>
            {/* Amount & Unit */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="amount">Amount</Label>
                <Input
                  id="amount"
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="1"
                  min="0.1"
                  step="0.1"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="unit">Unit</Label>
                <Input
                  id="unit"
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  placeholder="grams, cups, pieces..."
                />
              </div>
            </div>

            {/* Meal Type */}
            <div className="space-y-2">
              <Label>Meal Type</Label>
              <Select value={mealType} onValueChange={(value) => setMealType(value as MealType)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {MEAL_TYPES.map((meal) => (
                    <SelectItem key={meal} value={meal}>
                      {meal.charAt(0).toUpperCase() + meal.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Calorie Preview */}
            <div className="p-4 bg-secondary rounded-lg">
              <div className="flex justify-between items-center">
                <span className="font-medium">Estimated Calories:</span>
                <span className="text-xl font-bold text-primary">
                  {getEstimatedCalories()} cal
                </span>
              </div>
            </div>

            {/* Submit Button */}
            <Button 
              onClick={handleLogFood} 
              className="w-full" 
              disabled={isLogging || !amount || !unit}
            >
              {isLogging ? 'Logging...' : 'Log Food'}
            </Button>
          </>
        )}
      </CardContent>
    </Card>
  );
}