import React from "react";
import { getMonthData, DAYS_OF_WEEK, formatDate } from "../utils/dateUtils";
import { CalendarEvent, DateCell } from "../types";

interface CalendarGridProps {
  currentDate: Date;
  events: CalendarEvent[];
  onDateClick: (date: string) => void;
  view: "month" | "week" | "day";
}

const CalendarGrid: React.FC<CalendarGridProps> = ({
  currentDate,
  events,
  onDateClick,
  view,
}) => {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const cells: DateCell[] = getMonthData(year, month);

  const getEventsForDate = (dateStr: string) =>
    events.filter((e) => e.date === dateStr);

  // Helpers for week/day
  const getWeekStart = (date: Date) => {
    const d = new Date(date);
    const day = d.getDay(); // 0 (Sun) - 6
    d.setDate(d.getDate() - day);
    d.setHours(0, 0, 0, 0);
    return d;
  };

  if (view === "week") {
    const weekStart = getWeekStart(currentDate);
    const days = Array.from({ length: 7 }).map((_, i) => {
      const d = new Date(weekStart);
      d.setDate(weekStart.getDate() + i);
      return d;
    });

    return (
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-white">
        <div className="grid grid-cols-7 border-b border-gray-200 bg-gray-50">
          {days.map((d) => (
            <div
              key={d.toISOString()}
              className="py-2 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider"
            >
              {DAYS_OF_WEEK[d.getDay()]} {d.getDate()}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2 p-2">
          {days.map((d) => {
            const ds = formatDate(d);
            const dayEvents = getEventsForDate(ds);
            return (
              <div
                key={ds}
                className="min-h-[220px] border rounded p-2 bg-white cursor-pointer"
                onClick={() => onDateClick(ds)}
              >
                <div className="text-sm font-medium mb-2">
                  {d.toDateString()}
                </div>
                <div className="space-y-2">
                  {dayEvents.map((event) => (
                    <div
                      key={event.id}
                      className="px-2 py-1 rounded text-xs truncate font-medium border-l-4 shadow-sm"
                      style={{
                        backgroundColor: `${event.color}15`,
                        borderLeftColor: event.color,
                      }}
                      title={event.notes || event.title}
                    >
                      <div className="flex items-center gap-1">
                        {event.startTime && (
                          <span className="opacity-75 text-[10px]">
                            {event.startTime}
                          </span>
                        )}
                        <span>{event.title}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (view === "day") {
    const ds = formatDate(currentDate);
    const dayEvents = getEventsForDate(ds);
    return (
      <div className="flex-1 flex flex-col h-full overflow-auto bg-white p-4">
        <h3 className="text-lg font-semibold mb-4">
          {currentDate.toDateString()}
        </h3>
        <div className="space-y-3">
          {dayEvents.length === 0 && (
            <div className="text-sm text-gray-500">No events</div>
          )}
          {dayEvents.map((event) => (
            <div
              key={event.id}
              className="p-3 border rounded shadow-sm flex items-start gap-3"
              style={{ borderLeftColor: event.color }}
            >
              <div className="flex-1">
                <div className="text-sm font-medium">{event.title}</div>
                <div className="text-xs text-gray-500">
                  {event.startTime ? event.startTime : ""}{" "}
                  {event.endTime ? `– ${event.endTime}` : ""}
                </div>
                {event.notes && (
                  <div className="text-xs mt-2 text-gray-600">
                    {event.notes}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Default: month view
  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-white">
      {/* Day Headers */}
      <div className="grid grid-cols-7 border-b border-gray-200 bg-gray-50">
        {DAYS_OF_WEEK.map((day) => (
          <div
            key={day}
            className="py-2 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 grid-rows-6 flex-1 h-full">
        {cells.map((cell, index) => {
          const dayEvents = getEventsForDate(cell.date);

          return (
            <div
              key={cell.date + index}
              className={`min-h-[100px] border-b border-r border-gray-200 relative p-1 transition-colors hover:bg-gray-50 ${
                !cell.isCurrentMonth ? "bg-gray-50/50" : "bg-white"
              } ${cell.isToday ? "bg-blue-50/30" : ""}`}
              onClick={() => onDateClick(cell.date)}
            >
              <div className="flex justify-between items-start p-1">
                <span
                  className={`text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full ${
                    cell.isToday
                      ? "bg-accent text-white"
                      : cell.isCurrentMonth
                      ? "text-gray-900"
                      : "text-gray-400"
                  }`}
                >
                  {cell.dayOfMonth}
                </span>
              </div>

              <div className="mt-1 space-y-1 overflow-y-auto max-h-[80px] custom-scrollbar">
                {dayEvents.map((event) => (
                  <div
                    key={event.id}
                    className="px-2 py-1 rounded text-xs truncate font-medium border-l-4 shadow-sm cursor-pointer hover:opacity-80 transition-opacity"
                    style={{
                      backgroundColor: `${event.color}15`,
                      borderLeftColor: event.color,
                      color: "#1f2937",
                    }}
                    title={event.notes || event.title}
                  >
                    <div className="flex items-center gap-1">
                      {event.startTime && (
                        <span className="opacity-75 text-[10px]">
                          {event.startTime}
                        </span>
                      )}
                      <span>{event.title}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarGrid;
