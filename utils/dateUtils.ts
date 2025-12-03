import { DateCell } from '../types';

export const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

export const DAYS_OF_WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const getMonthData = (year: number, month: number): DateCell[] => {
  // Month is 0-indexed (0 = Jan, 11 = Dec)
  const firstDayOfMonth = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  
  // Day of week (0 = Sun, 6 = Sat)
  const startDayOfWeek = firstDayOfMonth.getDay();
  
  const cells: DateCell[] = [];
  const today = new Date();
  
  // Previous month padding
  const prevMonthDays = new Date(year, month, 0).getDate();
  for (let i = startDayOfWeek - 1; i >= 0; i--) {
    const day = prevMonthDays - i;
    const date = new Date(year, month - 1, day);
    cells.push({
      date: formatDate(date),
      isCurrentMonth: false,
      isToday: isSameDate(date, today),
      dayOfMonth: day,
    });
  }

  // Current month days
  for (let i = 1; i <= daysInMonth; i++) {
    const date = new Date(year, month, i);
    cells.push({
      date: formatDate(date),
      isCurrentMonth: true,
      isToday: isSameDate(date, today),
      dayOfMonth: i,
    });
  }

  // Next month padding to fill 6 rows (42 cells total usually covers all months)
  const totalCells = 42; 
  const remainingCells = totalCells - cells.length;
  
  for (let i = 1; i <= remainingCells; i++) {
    const date = new Date(year, month + 1, i);
    cells.push({
      date: formatDate(date),
      isCurrentMonth: false,
      isToday: isSameDate(date, today),
      dayOfMonth: i,
    });
  }

  return cells;
};

export const formatDate = (date: Date): string => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

export const isSameDate = (d1: Date, d2: Date): boolean => {
  return d1.getFullYear() === d2.getFullYear() &&
         d1.getMonth() === d2.getMonth() &&
         d1.getDate() === d2.getDate();
};

export const formatTime = (timeStr: string): string => {
  if (!timeStr) return '';
  const [hours, minutes] = timeStr.split(':');
  let h = parseInt(hours, 10);
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12;
  h = h ? h : 12;
  return `${h}:${minutes} ${ampm}`;
};
