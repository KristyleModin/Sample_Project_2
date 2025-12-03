import React, { useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import CalendarGrid from "./components/CalendarGrid";
import EventModal from "./components/EventModal";
import { CalendarEvent, EventColor } from "./types";

// Mock Data
const INITIAL_EVENTS: CalendarEvent[] = [
  {
    id: "1",
    title: "Dental Checkup",
    date: new Date().toISOString().split("T")[0], // Today
    startTime: "09:00",
    color: EventColor.Blue,
    notes: "Remember insurance card",
  },
  {
    id: "2",
    title: "Lunch with Sarah",
    date: new Date(new Date().setDate(new Date().getDate() + 2))
      .toISOString()
      .split("T")[0],
    startTime: "12:30",
    color: EventColor.Green,
    notes: "Sushi place",
  },
  {
    id: "3",
    title: "Project Deadline",
    date: new Date(new Date().setDate(new Date().getDate() + 5))
      .toISOString()
      .split("T")[0],
    startTime: "17:00",
    color: EventColor.Red,
    notes: "Submit final report",
  },
];

const App: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState<CalendarEvent[]>(INITIAL_EVENTS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | undefined>(
    undefined
  );
  const [view, setView] = useState<"month" | "week" | "day">("month");

  const handlePrevMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1)
    );
  };

  const handleNextMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1)
    );
  };

  const handleToday = () => {
    setCurrentDate(new Date());
  };

  const handleAddEventClick = () => {
    setSelectedDate(new Date().toISOString().split("T")[0]);
    setIsModalOpen(true);
  };

  const handleDateClick = (dateStr: string) => {
    setSelectedDate(dateStr);
    setIsModalOpen(true);
  };

  const handleSaveEvent = (newEvent: Omit<CalendarEvent, "id">) => {
    const event: CalendarEvent = {
      ...newEvent,
      id: Math.random().toString(36).substr(2, 9),
    };
    setEvents([...events, event]);
  };

  return (
    <div className="flex flex-col h-screen bg-page text-text-primary">
      <Header
        currentDate={currentDate}
        currentView={view}
        onChangeView={(v) => setView(v)}
        onPrevMonth={handlePrevMonth}
        onNextMonth={handleNextMonth}
        onToday={handleToday}
        onAddEvent={handleAddEventClick}
      />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          currentDate={currentDate}
          selectedDate={selectedDate}
          onSelectDate={handleDateClick}
          onPrevMonth={handlePrevMonth}
          onNextMonth={handleNextMonth}
          onToday={handleToday}
        />
        <main className="flex-1 flex flex-col overflow-hidden relative">
          <CalendarGrid
            currentDate={currentDate}
            events={events}
            onDateClick={handleDateClick}
            view={view}
          />
        </main>
      </div>

      <EventModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveEvent}
        initialDate={selectedDate}
      />
    </div>
  );
};

export default App;
