export enum EventColor {
  Blue = '#3B82F6',
  Green = '#10B981',
  Amber = '#F59E0B',
  Red = '#EF4444',
  Purple = '#8B5CF6',
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  startTime?: string; // HH:mm
  endTime?: string; // HH:mm
  color: EventColor;
  notes?: string;
  type?: string; // e.g., 'Work', 'Personal' (mapped to color usually)
}

export interface DateCell {
  date: string; // YYYY-MM-DD
  isCurrentMonth: boolean;
  isToday: boolean;
  dayOfMonth: number;
}
