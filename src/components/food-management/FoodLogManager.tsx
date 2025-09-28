import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { FoodLog, MEAL_TYPES } from '@/types';
import { formatTime, formatDisplayDate, calculateCalories } from '@/lib/utils-calories';
import { SAMPLE_FOODS } from '@/data/foods';
import { Pencil, Trash, Calendar, MagnifyingGlass, Funnel, CheckSquare, Square } from '@phosphor-icons/react';

interface FoodLogManagerProps {
  foodLogs: FoodLog[];
  onUpdateLog: (logId: string, updatedLog: Partial<FoodLog>) => void;
  onDeleteLog: (logId: string) => void;
  onBulkDelete?: (logIds: string[]) => void;
}

export function FoodLogManager({ foodLogs, onUpdateLog, onDeleteLog, onBulkDelete }: FoodLogManagerProps) {
  const [editingLog, setEditingLog] = useState<FoodLog | null>(null);
  const [deleteLogId, setDeleteLogId] = useState<string | null>(null);
  const [selectedLogs, setSelectedLogs] = useState<Set<string>>(new Set());
  const [bulkDeleteConfirm, setBulkDeleteConfirm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFilter, setDateFilter] = useState('all');
  const [mealFilter, setMealFilter] = useState('all');
  const [editForm, setEditForm] = useState({
    foodName: '',
    calories: '',
    amount: '',
    unit: '',
    mealType: 'breakfast' as 'breakfast' | 'lunch' | 'dinner' | 'snack',
    originalAmount: 1, // Store original amount for calorie calculations
    originalCalories: 0 // Store original calories for calculations
  });

  // Get unique dates for filter dropdown
  const availableDates = useMemo(() => {
    const dates = [...new Set(foodLogs.map(log => log.date))].sort().reverse();
    return dates;
  }, [foodLogs]);

  // Filter logs based on search and filters
  const filteredLogs = useMemo(() => {
    let logs = [...foodLogs];

    // Search by food name
    if (searchTerm) {
      logs = logs.filter(log => 
        log.foodName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by date
    if (dateFilter && dateFilter !== 'all') {
      logs = logs.filter(log => log.date === dateFilter);
    }

    // Filter by meal type
    if (mealFilter !== 'all') {
      logs = logs.filter(log => log.mealType === mealFilter);
    }

    // Sort by timestamp (most recent first)
    return logs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }, [foodLogs, searchTerm, dateFilter, mealFilter]);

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
    
    // Only allow whole numbers
    if (newAmount !== '' && !/^\d+$/.test(newAmount)) {
      return;
    }
    
    const newAmountNum = parseInt(newAmount) || 0;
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
      amount: parseInt(editForm.amount) || 0,
      unit: editForm.unit,
      mealType: editForm.mealType
    });
    
    setEditingLog(null);
  };

  const confirmDelete = (logId: string) => {
    onDeleteLog(logId);
    setDeleteLogId(null);
  };

  const handleBulkDelete = () => {
    if (onBulkDelete && selectedLogs.size > 0) {
      onBulkDelete(Array.from(selectedLogs));
      setSelectedLogs(new Set());
    }
    setBulkDeleteConfirm(false);
  };

  const toggleLogSelection = (logId: string) => {
    const newSelection = new Set(selectedLogs);
    if (newSelection.has(logId)) {
      newSelection.delete(logId);
    } else {
      newSelection.add(logId);
    }
    setSelectedLogs(newSelection);
  };

  const selectAllVisible = () => {
    const allVisibleIds = new Set(filteredLogs.map(log => log.id));
    setSelectedLogs(allVisibleIds);
  };

  const deselectAll = () => {
    setSelectedLogs(new Set());
  };

  const clearFilters = () => {
    setSearchTerm('');
    setDateFilter('all');
    setMealFilter('all');
    setSelectedLogs(new Set());
  };

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Funnel className="h-5 w-5" />
            <span>Filter & Search</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <Label htmlFor="search">Search Food</Label>
              <div className="relative">
                <MagnifyingGlass className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="Search by food name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="date-filter">Date</Label>
              <Select value={dateFilter} onValueChange={setDateFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All dates" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All dates</SelectItem>
                  {availableDates.map((date) => (
                    <SelectItem key={date} value={date}>
                      {formatDisplayDate(date)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="meal-filter">Meal Type</Label>
              <Select value={mealFilter} onValueChange={setMealFilter}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All meals</SelectItem>
                  {MEAL_TYPES.map((meal) => (
                    <SelectItem key={meal} value={meal}>
                      {meal.charAt(0).toUpperCase() + meal.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-end">
              <Button variant="outline" onClick={clearFilters}>
                Clear Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results Summary & Bulk Actions */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {filteredLogs.length} of {foodLogs.length} food logs
          {selectedLogs.size > 0 && (
            <span className="ml-2 text-primary font-medium">
              ({selectedLogs.size} selected)
            </span>
          )}
        </p>
        
        {selectedLogs.size > 0 && onBulkDelete && (
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" onClick={deselectAll}>
              Deselect All
            </Button>
            <Button 
              variant="destructive" 
              size="sm" 
              onClick={() => setBulkDeleteConfirm(true)}
            >
              Delete {selectedLogs.size} Selected
            </Button>
          </div>
        )}
      </div>

      {/* Food Logs List */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Food Logs</CardTitle>
            {filteredLogs.length > 0 && (
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={selectedLogs.size === filteredLogs.length ? deselectAll : selectAllVisible}
                >
                  {selectedLogs.size === filteredLogs.length ? (
                    <>
                      <Square className="mr-2 h-4 w-4" />
                      Deselect All
                    </>
                  ) : (
                    <>
                      <CheckSquare className="mr-2 h-4 w-4" />
                      Select All Visible
                    </>
                  )}
                </Button>
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {filteredLogs.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">
                {foodLogs.length === 0 
                  ? "No food logs found. Start logging your meals!"
                  : "No logs match your current filters."
                }
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredLogs.map((log) => (
                <div
                  key={log.id}
                  className={`flex items-center justify-between p-4 rounded-lg border transition-colors ${
                    selectedLogs.has(log.id) 
                      ? 'border-primary bg-primary/5' 
                      : 'border-border'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Checkbox
                      checked={selectedLogs.has(log.id)}
                      onCheckedChange={() => toggleLogSelection(log.id)}
                    />
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <span className="font-medium text-foreground text-lg">
                          {log.foodName}
                        </span>
                        <Badge className={getMealColor(log.mealType)}>
                          {log.mealType}
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <span>{log.amount} {log.unit}</span>
                        <span className="flex items-center space-x-1">
                          <Calendar className="h-3 w-3" />
                          <span>{formatDisplayDate(log.date)}</span>
                        </span>
                        <span>{formatTime(log.timestamp)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <span className="font-semibold text-foreground text-lg">
                        {log.calories}
                      </span>
                      <span className="text-sm text-muted-foreground ml-1">
                        cal
                      </span>
                    </div>
                    <div className="flex space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEditLog(log)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setDeleteLogId(log.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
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
                  step="1"
                  min="1"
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

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteLogId} onOpenChange={() => setDeleteLogId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Food Log</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this food log? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteLogId && confirmDelete(deleteLogId)}
              className="bg-destructive text-destructive-foreground"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Bulk Delete Confirmation Dialog */}
      <AlertDialog open={bulkDeleteConfirm} onOpenChange={setBulkDeleteConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Multiple Food Logs</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete {selectedLogs.size} food logs? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleBulkDelete}
              className="bg-destructive text-destructive-foreground"
            >
              Delete {selectedLogs.size} Logs
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}