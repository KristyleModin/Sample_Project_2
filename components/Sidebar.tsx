import React from "react";
import {
  getMonthData,
  MONTH_NAMES,
  DAYS_OF_WEEK,
  formatDate,
} from "../utils/dateUtils";
import { EventColor } from "../types";

interface SidebarProps {
  currentDate: Date;
  selectedDate?: string | undefined;
  onSelectDate: (dateStr: string) => void;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onToday: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  currentDate,
  selectedDate,
  onSelectDate,
  onPrevMonth,
  onNextMonth,
  onToday,
}) => {
  const legendItems = [
    { label: "Work", color: EventColor.Blue },
    { label: "Personal", color: EventColor.Green },
    { label: "Important", color: EventColor.Amber },
    { label: "Health", color: EventColor.Red },
    { label: "Family", color: EventColor.Purple },
  ];

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const cells = getMonthData(year, month);

  const todayStr = formatDate(new Date());

  return (
    <aside className="hidden lg:flex flex-col w-64 border-r border-gray-200 bg-white p-6 gap-6 h-[calc(100vh-80px)] overflow-y-auto">
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <button
              onClick={onPrevMonth}
              className="p-1 rounded hover:bg-gray-100"
            >
              ‹
            </button>
            <div className="text-sm font-semibold">
              {MONTH_NAMES[month]} {year}
            </div>
            <button
              onClick={onNextMonth}
              className="p-1 rounded hover:bg-gray-100"
            >
              ›
            </button>
          </div>
          <button
            onClick={onToday}
            className="text-xs text-gray-500 hover:underline"
          >
            Today
          </button>
        </div>

        <div className="grid grid-cols-7 gap-y-1 text-center text-xs text-gray-500">
          {DAYS_OF_WEEK.map((d) => (
            <div key={d} className="py-1">
              {d[0]}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1 mt-2 text-center text-sm text-gray-700">
          {cells.map((cell) => {
            const isToday = cell.date === todayStr;
            const isSelected = selectedDate === cell.date;
            return (
              <button
                key={cell.date}
                onClick={() => onSelectDate(cell.date)}
                className={`py-1 rounded w-full ${
                  cell.isCurrentMonth ? "text-gray-800" : "text-gray-400"
                } ${isSelected ? "bg-accent text-white" : ""} ${
                  isToday && !isSelected ? "ring-1 ring-accent/30" : ""
                }`}
                title={cell.date}
              >
                {cell.dayOfMonth}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
          My Calendars
        </h3>
        <div className="space-y-3">
          {legendItems.map((item) => (
            <div key={item.label} className="flex items-center gap-3">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-sm text-gray-700">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      

    </aside>
  );
};

export default Sidebar;
