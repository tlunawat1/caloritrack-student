import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { DailySummary, FoodLog, MEAL_TYPES } from '@/types';
import { formatTime, calculateCalories } from '@/lib/utils-calories';
import { SAMPLE_FOODS } from '@/data/foods';
import { Robot, Pencil, Trash, DotsThree } from '@phosphor-icons/react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

interface RecentLogsProps {
  dailySummary: DailySummary;
  onUpdateLog: (logId: string, updatedLog: Partial<FoodLog>) => void;
  onDeleteLog: (logId: string) => void;
}

export function RecentLogs({ dailySummary, onUpdateLog, onDeleteLog }: RecentLogsProps) {
  const [editingLog, setEditingLog] = useState<FoodLog | null>(null);
  const [editForm, setEditForm] = useState({
    foodName: '',
    calories: '',
    amount: '',
    unit: '',
    mealType: 'breakfast' as 'breakfast' | 'lunch' | 'dinner' | 'snack',
    originalAmount: 1,
    originalCalories: 0
  });

  const recentLogs = dailySummary.logs.slice(-5).reverse();

  const getMealColor = (mealType: string) => {
    switch (mealType) {
      case 'breakfast': return 'bg-yellow-100 text-yellow-800';
      case 'lunch': return 'bg-green-100 text-green-800';
      case 'dinner': return 'bg-blue-100 text-blue-800';
      case 'snack': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleEditLog = (log: FoodLog) => {
    setEditingLog(log);
    setEditForm({
      foodName: log.foodName,
      calories: log.calories.toString(),
      amount: log.amount.toString(),
      unit: log.unit,
      mealType: log.mealType,
      originalAmount: log.amount,
      originalCalories: log.calories
    });
  };

  const handleAmountChange = (newAmount: string) => {
    if (!editingLog) return;
    
    const newAmountNum = parseFloat(newAmount) || 0;
    let newCalories = 0;

    // Try to find the food item in the database to get accurate calorie calculation
    const foodItem = SAMPLE_FOODS.find(food => food.id === editingLog.foodId || food.name === editingLog.foodName);
    
    if (foodItem) {
      // Use the food database for accurate calculation
      if (foodItem.common_serving && editForm.unit === foodItem.common_serving.unit) {
        newCalories = Math.round(foodItem.common_serving.calories * newAmountNum);
      } else {
        newCalories = calculateCalories(foodItem.calories_per_100g, newAmountNum, editForm.unit);
      }
    } else {
      // Fallback: proportional scaling if food not found in database
      const originalAmountNum = editForm.originalAmount || 1;
      const originalCaloriesNum = editForm.originalCalories || 0;
      newCalories = Math.round((originalCaloriesNum * newAmountNum) / originalAmountNum);
    }
    
    setEditForm(prev => ({
      ...prev,
      amount: newAmount,
      calories: newCalories.toString()
    }));
  };

  const handleSaveEdit = () => {
    if (!editingLog) return;
    
    onUpdateLog(editingLog.id, {
      foodName: editForm.foodName,
      calories: parseInt(editForm.calories) || 0,
      amount: parseFloat(editForm.amount) || 0,
      unit: editForm.unit,
      mealType: editForm.mealType
    });
    
    setEditingLog(null);
  };

  const handleDeleteLog = (logId: string) => {
    onDeleteLog(logId);
  };

  if (recentLogs.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Food Logs</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <p className="text-muted-foreground">No food logged yet today.</p>
            <p className="text-sm text-muted-foreground mt-2">
              Start by logging your first meal!
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Recent Food Logs</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentLogs.map((log) => (
              <div
                key={log.id}
                className="flex items-center justify-between p-3 rounded-lg border border-border"
              >
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium text-foreground">
                      {log.foodName}
                    </span>
                    {log.isAiGenerated && (
                      <div className="flex items-center space-x-1">
                        <Robot className="h-3 w-3 text-accent" />
                        <span className="text-xs text-accent">AI</span>
                      </div>
                    )}
                    <Badge className={getMealColor(log.mealType)}>
                      {log.mealType}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {log.amount} {log.unit} • {formatTime(log.timestamp)}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="text-right">
                    <span className="font-semibold text-foreground">
                      {log.calories}
                    </span>
                    <span className="text-sm text-muted-foreground ml-1">
                      cal
                    </span>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <DotsThree className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem 
                        onClick={() => handleEditLog(log)}
                        disabled={log.isAiGenerated}
                      >
                        <Pencil className="mr-2 h-4 w-4" />
                        Edit
                        {log.isAiGenerated && <span className="ml-auto text-xs opacity-60">(AI)</span>}
                      </DropdownMenuItem>
                      <DropdownMenuItem 
                        onClick={() => handleDeleteLog(log.id)}
                        className="text-destructive"
                      >
                        <Trash className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            ))}
          </div>
          
          {dailySummary.logs.length > 5 && (
            <div className="mt-4 text-center">
              <p className="text-sm text-muted-foreground">
                Showing last 5 entries • {dailySummary.logs.length} total today
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={!!editingLog} onOpenChange={() => setEditingLog(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Food Log</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="edit-food-name">Food Name</Label>
              <Input
                id="edit-food-name"
                value={editForm.foodName}
                onChange={(e) => setEditForm(prev => ({ ...prev, foodName: e.target.value }))}
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-calories">Calories</Label>
                <Input
                  id="edit-calories"
                  type="number"
                  value={editForm.calories}
                  onChange={(e) => setEditForm(prev => ({ ...prev, calories: e.target.value }))}
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Calories adjust automatically when you change the amount
                </p>
              </div>
              <div>
                <Label htmlFor="edit-meal-type">Meal Type</Label>
                <Select
                  value={editForm.mealType}
                  onValueChange={(value) => setEditForm(prev => ({ ...prev, mealType: value as any }))}
                >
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
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-amount">Amount</Label>
                <Input
                  id="edit-amount"
                  type="number"
                  step="0.1"
                  value={editForm.amount}
                  onChange={(e) => handleAmountChange(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="edit-unit">Unit</Label>
                <Input
                  id="edit-unit"
                  value={editForm.unit}
                  onChange={(e) => setEditForm(prev => ({ ...prev, unit: e.target.value }))}
                  placeholder="serving, cup, etc."
                />
              </div>
            </div>

            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setEditingLog(null)}>
                Cancel
              </Button>
              <Button onClick={handleSaveEdit}>
                Save Changes
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}