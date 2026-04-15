import { 
  format, 
  addDays, 
  addMonths, 
  subMonths, 
  startOfMonth, 
  endOfMonth, 
  eachDayOfInterval, 
  isToday, 
  isSameDay, 
  parseISO 
} from 'date-fns';

/**
 * Format date as YYYY-MM-DD (for API calls)
 */
export const formatDate = (date: Date): string => {
  return format(date, 'yyyy-MM-dd');
};

/**
 * Format date for display (e.g., "Monday, April 14, 2026")
 */
export const formatDisplayDate = (date: Date): string => {
  return format(date, 'EEEE, MMMM dd, yyyy');
};

/**
 * Format time from "HH:mm" to readable format (e.g., "10:00 AM")
 */
export const formatTime = (time: string): string => {
  if (!time) return '';
  
  const [hours, minutes] = time.split(':').map(Number);
  const date = new Date(2025, 0, 1, hours, minutes);
  
  return format(date, 'h:mm a');
};

/**
 * Generate all days in the current month for calendar
 */
export const generateCalendarDays = (date: Date): Date[] => {
  const start = startOfMonth(date);
  const end = endOfMonth(date);
  return eachDayOfInterval({ start, end });
};

/**
 * Check if two dates are the same day
 */
export const isSameDate = (date1: Date, date2: Date): boolean => {
  return isSameDay(date1, date2);
};

/**
 * Check if date is today
 */
export const isCurrentDay = (date: Date): boolean => {
  return isToday(date);
};

/**
 * Add days to a date
 */
export const addDaysToDate = (date: Date, days: number): Date => {
  return addDays(date, days);
};

/**
 * Parse string date from API to Date object
 */
export const parseDate = (dateString: string): Date => {
  return parseISO(dateString);
};

/**
 * Get current month and year as string
 */
export const getMonthYear = (date: Date): string => {
  return format(date, 'MMMM yyyy');
};

/**
 * Get next month
 */
export const getNextMonth = (date: Date): Date => {
  return addMonths(date, 1);
};

/**
 * Get previous month
 */
export const getPreviousMonth = (date: Date): Date => {
  return subMonths(date, 1);
};

export default {
  formatDate,
  formatDisplayDate,
  formatTime,
  generateCalendarDays,
  isSameDate,
  isCurrentDay,
  addDaysToDate,
  parseDate,
  getMonthYear,
  getNextMonth,
  getPreviousMonth,
};