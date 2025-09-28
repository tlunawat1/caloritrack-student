import { format, parseISO, startOfDay, subDays } from 'date-fns';

export function formatDate(date: Date): string {
  return format(date, 'yyyy-MM-dd');
}

export function formatDisplayDate(dateString: string): string {
  return format(parseISO(dateString), 'MMM d, yyyy');
}

export function formatTime(timestamp: string): string {
  return format(parseISO(timestamp), 'h:mm a');
}

export function getTodayString(): string {
  return formatDate(new Date());
}

export function getWeekDates(): string[] {
  const today = startOfDay(new Date());
  const dates: string[] = [];
  
  for (let i = 6; i >= 0; i--) {
    dates.push(formatDate(subDays(today, i)));
  }
  
  return dates;
}

export function generateId(): string {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
}

export function calculateCalories(caloriesPer100g: number, amount: number, unit: string): number {
  // Simple conversion - in a real app this would be more sophisticated
  if (unit.includes('cup')) return Math.round(caloriesPer100g * (amount * 0.8)); // Rough estimate
  if (unit.includes('tbsp')) return Math.round(caloriesPer100g * (amount * 0.15));
  if (unit.includes('slice')) return Math.round(caloriesPer100g * (amount * 0.3));
  if (unit.includes('piece') || unit.includes('medium')) return Math.round(caloriesPer100g * (amount * 1.2));
  
  // Default to grams
  return Math.round((caloriesPer100g * amount) / 100);
}