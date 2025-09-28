import { useState, useEffect } from 'react';
import { useKV } from '@github/spark/hooks';
import { Navigation } from '@/components/layout/Navigation';
import { PageLayout, PageCard } from '@/components/layout/PageLayout';
import { DailyProgress } from '@/components/dashboard/DailyProgress';
import { RecentLogs } from '@/components/dashboard/RecentLogs';
import { MealBreakdown } from '@/components/dashboard/MealBreakdown';
import { FoodSearch } from '@/components/food-logging/FoodSearch';
import { FoodLogManager } from '@/components/food-management/FoodLogManager';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';
import { FoodLog, UserProfile, DailySummary } from '@/types';
import { getTodayString, getWeekDates, formatDisplayDate } from '@/lib/utils-calories';

const DEFAULT_DAILY_GOAL = 2000;

function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [userProfile, setUserProfile] = useKV<UserProfile>('user-profile', {
    id: 'default-user',
    name: 'Student',
    dailyCalorieGoal: DEFAULT_DAILY_GOAL,
    createdAt: new Date().toISOString(),
  });
  const [foodLogs, setFoodLogs] = useKV<FoodLog[]>('food-logs', []);
  
  // Profile editing state
  const [newGoal, setNewGoal] = useState(userProfile?.dailyCalorieGoal?.toString() || DEFAULT_DAILY_GOAL.toString());
  const [newName, setNewName] = useState(userProfile?.name || 'Student');

  // Update profile form when userProfile changes
  useEffect(() => {
    if (userProfile) {
      setNewGoal(userProfile.dailyCalorieGoal.toString());
      setNewName(userProfile.name);
    }
  }, [userProfile]);

  // Calculate daily summary for today
  const calculateDailySummary = (): DailySummary => {
    const today = getTodayString();
    const todayLogs = (foodLogs || []).filter(log => log.date === today);
    
    const meals = {
      breakfast: 0,
      lunch: 0,
      dinner: 0,
      snack: 0,
    };

    let totalCalories = 0;
    
    todayLogs.forEach(log => {
      totalCalories += log.calories;
      meals[log.mealType] += log.calories;
    });

    return {
      date: today,
      totalCalories,
      goalCalories: userProfile?.dailyCalorieGoal || DEFAULT_DAILY_GOAL,
      meals,
      logs: todayLogs,
    };
  };

  const dailySummary = calculateDailySummary();

  const handleFoodLog = (log: FoodLog) => {
    setFoodLogs(currentLogs => [...(currentLogs || []), log]);
    toast.success(`Logged ${log.foodName} (${log.calories} cal)`);
  };

  const handleUpdateLog = (logId: string, updatedData: Partial<FoodLog>) => {
    setFoodLogs(currentLogs => 
      (currentLogs || []).map(log => 
        log.id === logId ? { ...log, ...updatedData } : log
      )
    );
    toast.success('Food log updated successfully');
  };

  const handleDeleteLog = (logId: string) => {
    setFoodLogs(currentLogs => 
      (currentLogs || []).filter(log => log.id !== logId)
    );
    toast.success('Food log deleted');
  };

  const handleBulkDeleteLogs = (logIds: string[]) => {
    setFoodLogs(currentLogs => 
      (currentLogs || []).filter(log => !logIds.includes(log.id))
    );
    toast.success(`${logIds.length} food logs deleted`);
  };

  const handleSaveProfile = () => {
    if (setUserProfile && userProfile) {
      const updatedProfile = {
        ...userProfile,
        name: newName,
        dailyCalorieGoal: parseInt(newGoal) || DEFAULT_DAILY_GOAL,
      };
      setUserProfile(updatedProfile);
      toast.success('Profile settings updated!');
    }
  };

  const renderDashboard = () => (
    <PageLayout 
      title="Dashboard" 
      subtitle={`Welcome back! Today is ${formatDisplayDate(getTodayString())}`}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div className="md:col-span-2">
          <DailyProgress dailySummary={dailySummary} />
        </div>
        <RecentLogs 
          dailySummary={dailySummary} 
          onUpdateLog={handleUpdateLog}
          onDeleteLog={handleDeleteLog}
        />
        <MealBreakdown dailySummary={dailySummary} />
      </div>
    </PageLayout>
  );

  const renderLogFood = () => (
    <PageLayout title="Log Food" subtitle="Search and log your meals">
      <div className="max-w-2xl mx-auto">
        <FoodSearch onFoodLog={handleFoodLog} />
      </div>
    </PageLayout>
  );

  const renderManageLogs = () => (
    <PageLayout title="Manage Food Logs" subtitle="Edit, delete, and search your food entries">
      <FoodLogManager
        foodLogs={foodLogs || []}
        onUpdateLog={handleUpdateLog}
        onDeleteLog={handleDeleteLog}
        onBulkDelete={handleBulkDeleteLogs}
      />
    </PageLayout>
  );

  const renderAnalytics = () => {
    const weekDates = getWeekDates();
    const currentFoodLogs = foodLogs || [];
    const weeklyData = weekDates.map(date => {
      const dayLogs = currentFoodLogs.filter(log => log.date === date);
      const totalCalories = dayLogs.reduce((sum, log) => sum + log.calories, 0);
      return {
        date,
        displayDate: formatDisplayDate(date).slice(0, 6), // Short format
        calories: totalCalories,
        goal: userProfile?.dailyCalorieGoal || DEFAULT_DAILY_GOAL,
      };
    });

    return (
      <PageLayout title="Analytics" subtitle="View your weekly progress">
        <PageCard>
          <h3 className="text-lg font-semibold mb-4">Weekly Overview</h3>
          <div className="space-y-4">
            {weeklyData.map(({ date, displayDate, calories, goal }) => {
              const percentage = goal > 0 ? (calories / goal) * 100 : 0;
              const isToday = date === getTodayString();
              
              return (
                <div key={date} className={`p-4 rounded-lg border ${isToday ? 'border-primary bg-primary/5' : 'border-border'}`}>
                  <div className="flex justify-between items-center mb-2">
                    <span className={`font-medium ${isToday ? 'text-primary' : 'text-foreground'}`}>
                      {displayDate} {isToday && '(Today)'}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {calories}/{goal} cal ({Math.round(percentage)}%)
                    </span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-300 ${
                        percentage <= 100 ? 'bg-primary' : 'bg-destructive'
                      }`}
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          
          <div className="mt-6 p-4 bg-secondary rounded-lg">
            <h4 className="font-medium mb-2">Weekly Summary</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Average Daily:</span>
                <span className="ml-2 font-medium">
                  {Math.round(weeklyData.reduce((sum, day) => sum + day.calories, 0) / 7)} cal
                </span>
              </div>
              <div>
                <span className="text-muted-foreground">Days on Track:</span>
                <span className="ml-2 font-medium">
                  {weeklyData.filter(day => day.calories <= day.goal && day.calories > 0).length}/7
                </span>
              </div>
            </div>
          </div>
        </PageCard>
      </PageLayout>
    );
  };

  const renderProfile = () => {
    return (
      <PageLayout title="Profile" subtitle="Manage your account settings">
        <div className="max-w-2xl mx-auto">
          <PageCard>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Your name"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="calorie-goal">Daily Calorie Goal</Label>
                <Input
                  id="calorie-goal"
                  type="number"
                  value={newGoal}
                  onChange={(e) => setNewGoal(e.target.value)}
                  placeholder="2000"
                  min="1000"
                  max="5000"
                />
                <p className="text-sm text-muted-foreground">
                  Recommended: 1800-2200 for most college students
                </p>
              </div>
              
              <Button onClick={handleSaveProfile} className="w-full">
                Save Settings
              </Button>
            </div>
          </PageCard>
          
          <PageCard>
            <h3 className="text-lg font-semibold mb-4">App Statistics</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-secondary rounded-lg">
                <div className="text-2xl font-bold text-primary">{(foodLogs || []).length}</div>
                <div className="text-sm text-muted-foreground">Total Foods Logged</div>
              </div>
              <div className="text-center p-4 bg-secondary rounded-lg">
                <div className="text-2xl font-bold text-primary">
                  {new Set((foodLogs || []).map(log => log.date)).size}
                </div>
                <div className="text-sm text-muted-foreground">Days Tracked</div>
              </div>
            </div>
          </PageCard>
        </div>
      </PageLayout>
    );
  };

  const renderCurrentView = () => {
    switch (activeView) {
      case 'dashboard':
        return renderDashboard();
      case 'log-food':
        return renderLogFood();
      case 'manage-logs':
        return renderManageLogs();
      case 'analytics':
        return renderAnalytics();
      case 'profile':
        return renderProfile();
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation activeView={activeView} onViewChange={setActiveView} />
      {renderCurrentView()}
      <Toaster />
    </div>
  );
}

export default App;