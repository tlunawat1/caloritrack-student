import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DailySummary } from '@/types';

interface DailyProgressProps {
  dailySummary: DailySummary;
}

export function DailyProgress({ dailySummary }: DailyProgressProps) {
  const { totalCalories, goalCalories } = dailySummary;
  const progressPercentage = Math.min((totalCalories / goalCalories) * 100, 100);
  const remaining = Math.max(goalCalories - totalCalories, 0);

  const getProgressColor = () => {
    if (progressPercentage <= 50) return 'text-primary';
    if (progressPercentage <= 80) return 'text-accent';
    if (progressPercentage <= 100) return 'text-green-600';
    return 'text-destructive';
  };

  const getMotivationalMessage = () => {
    if (progressPercentage <= 25) return "Great start! Keep logging your meals.";
    if (progressPercentage <= 50) return "You're making progress! Keep it up.";
    if (progressPercentage <= 75) return "Doing well! You're on track.";
    if (progressPercentage <= 100) return "Almost there! Stay consistent.";
    return "Goal reached! Consider lighter options for remaining meals.";
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Today's Progress</span>
          <span className={`text-sm font-medium ${getProgressColor()}`}>
            {Math.round(progressPercentage)}%
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-2xl font-bold text-foreground">
              {totalCalories}
            </span>
            <span className="text-muted-foreground">
              / {goalCalories} calories
            </span>
          </div>
          
          <Progress value={progressPercentage} className="h-3" />
          
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">
              {remaining} calories remaining
            </span>
          </div>
          
          <div className="mt-4 p-3 bg-secondary rounded-lg">
            <p className="text-sm text-secondary-foreground">
              {getMotivationalMessage()}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}