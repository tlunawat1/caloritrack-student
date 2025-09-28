import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DailySummary } from '@/types';
import { formatTime } from '@/lib/utils-calories';

interface RecentLogsProps {
  dailySummary: DailySummary;
}

export function RecentLogs({ dailySummary }: RecentLogsProps) {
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
                  <Badge className={getMealColor(log.mealType)}>
                    {log.mealType}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  {log.amount} {log.unit} • {formatTime(log.timestamp)}
                </p>
              </div>
              <div className="text-right">
                <span className="font-semibold text-foreground">
                  {log.calories}
                </span>
                <span className="text-sm text-muted-foreground ml-1">
                  cal
                </span>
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
  );
}