import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DailySummary } from '@/types';

interface MealBreakdownProps {
  dailySummary: DailySummary;
}

export function MealBreakdown({ dailySummary }: MealBreakdownProps) {
  const { meals, totalCalories } = dailySummary;
  
  const mealData = [
    { name: 'Breakfast', calories: meals.breakfast, color: 'bg-yellow-500' },
    { name: 'Lunch', calories: meals.lunch, color: 'bg-green-500' },
    { name: 'Dinner', calories: meals.dinner, color: 'bg-blue-500' },
    { name: 'Snacks', calories: meals.snack, color: 'bg-purple-500' },
  ];

  const getPercentage = (calories: number) => {
    if (totalCalories === 0) return 0;
    return Math.round((calories / totalCalories) * 100);
  };

  const getBarWidth = (calories: number) => {
    if (totalCalories === 0) return '0%';
    return `${Math.min((calories / totalCalories) * 100, 100)}%`;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Meal Breakdown</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mealData.map(({ name, calories, color }) => (
            <div key={name} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-foreground">
                  {name}
                </span>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-muted-foreground">
                    {calories} cal
                  </span>
                  <span className="text-xs text-muted-foreground">
                    ({getPercentage(calories)}%)
                  </span>
                </div>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${color} transition-all duration-300`}
                  style={{ width: getBarWidth(calories) }}
                />
              </div>
            </div>
          ))}
          
          {totalCalories === 0 && (
            <div className="text-center py-4">
              <p className="text-sm text-muted-foreground">
                Log some food to see your meal breakdown!
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}