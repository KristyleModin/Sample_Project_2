import React from "react";
import { MONTH_NAMES } from "../utils/dateUtils";
import Button from "./Button";

interface HeaderProps {
  currentDate: Date;
  currentView: "month" | "week" | "day";
  onChangeView: (view: "month" | "week" | "day") => void;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onToday: () => void;
  onAddEvent: () => void;
}

const Header: React.FC<HeaderProps> = ({
  currentDate,
  currentView,
  onChangeView,
  onPrevMonth,
  onNextMonth,
  onToday,
  onAddEvent,
}) => {
  const monthName = MONTH_NAMES[currentDate.getMonth()];
  const year = currentDate.getFullYear();

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 flex flex-col md:flex-row items-center justify-between sticky top-0 z-20 shadow-sm gap-4 md:gap-0">
      {/* Left: Navigation */}
      <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-start">
        <div className="flex items-center gap-2">
          <button
            onClick={onPrevMonth}
            className="p-2 rounded-full hover:bg-gray-100 text-gray-600 focus:outline-none"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <h1 className="text-xl md:text-2xl font-semibold text-gray-900 min-w-[140px] text-center">
            {monthName} {year}
          </h1>
          <button
            onClick={onNextMonth}
            className="p-2 rounded-full hover:bg-gray-100 text-gray-600 focus:outline-none"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Center: View Toggles (Visual only for this demo) */}
      <div className="hidden md:flex bg-gray-100 p-1 rounded-lg">
        <button
          onClick={() => onChangeView("month")}
          className={`px-4 py-1.5 text-sm font-medium rounded-md ${
            currentView === "month"
              ? "bg-white text-gray-900 shadow-sm"
              : "text-gray-500 hover:text-gray-900"
          }`}
        >
          Month
        </button>
        <button
          onClick={() => onChangeView("week")}
          className={`px-4 py-1.5 text-sm font-medium rounded-md ${
            currentView === "week"
              ? "bg-white text-gray-900 shadow-sm"
              : "text-gray-500 hover:text-gray-900"
          }`}
        >
          Week
        </button>
        <button
          onClick={() => onChangeView("day")}
          className={`px-4 py-1.5 text-sm font-medium rounded-md ${
            currentView === "day"
              ? "bg-white text-gray-900 shadow-sm"
              : "text-gray-500 hover:text-gray-900"
          }`}
        >
          Day
        </button>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3 w-full md:w-auto justify-end">
        <Button variant="secondary" onClick={onToday}>
          Today
        </Button>
        <Button
          variant="primary"
          onClick={onAddEvent}
          className="flex items-center gap-2"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
          Add Event
        </Button>
      </div>
    </header>
  );
};

export default Header;
