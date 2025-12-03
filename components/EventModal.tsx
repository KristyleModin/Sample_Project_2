import React, { useState, useEffect } from "react";
import { CalendarEvent, EventColor } from "../types";
import Button from "./Button";
import { parseEventFromText } from "../services/geminiSevice";

interface EventModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (event: Omit<CalendarEvent, "id">) => void;
  initialDate?: string;
}

const COLOR_OPTIONS = [
  { value: EventColor.Blue, label: "Work" },
  { value: EventColor.Green, label: "Personal" },
  { value: EventColor.Amber, label: "Important" },
  { value: EventColor.Red, label: "Health" },
  { value: EventColor.Purple, label: "Family" },
];

const EventModal: React.FC<EventModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialDate,
}) => {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(
    initialDate || new Date().toISOString().split("T")[0]
  );
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [color, setColor] = useState<EventColor>(EventColor.Blue);
  const [notes, setNotes] = useState("");

  const [smartText, setSmartText] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSmartInput, setShowSmartInput] = useState(false);

  useEffect(() => {
    if (isOpen && initialDate) {
      setDate(initialDate);
    }
    if (!isOpen) {
      // Reset form on close
      setTitle("");
      setStartTime("");
      setEndTime("");
      setNotes("");
      setColor(EventColor.Blue);
      setSmartText("");
      setShowSmartInput(false);
    }
  }, [isOpen, initialDate]);

  const handleSmartFill = async () => {
    if (!smartText.trim()) return;
    setIsProcessing(true);
    try {
      const result = await parseEventFromText(smartText);
      if (result) {
        if (result.title) setTitle(result.title);
        if (result.date) setDate(result.date);
        if (result.startTime) setStartTime(result.startTime);
        if (result.endTime) setEndTime(result.endTime);
        if (result.color) setColor(result.color);
        if (result.notes) setNotes(result.notes);
        setShowSmartInput(false);
      }
    } catch (e) {
      console.error("Smart fill failed", e);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      title,
      date,
      startTime,
      endTime,
      color,
      notes,
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6 animate-in fade-in zoom-in duration-200">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Add New Event</h2>
          <Button variant="ghost" onClick={onClose} size="sm">
            ✕
          </Button>
        </div>

        <div className="mb-4">
          {!showSmartInput ? (
            <button
              type="button"
              onClick={() => setShowSmartInput(true)}
              className="text-xs flex items-center gap-1 text-purple-600 font-medium hover:underline"
            >
              ✨ Use AI Smart Fill
            </button>
          ) : (
            <div className="space-y-2">
              <textarea
                rows={2}
                value={smartText}
                onChange={(e) => setSmartText(e.target.value)}
                placeholder="e.g., Doctor appointment tomorrow at 9am - bring insurance"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent sm:text-sm"
              />
              <div className="flex gap-2 justify-end">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setShowSmartInput(false);
                    setSmartText("");
                  }}
                >
                  Cancel
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={handleSmartFill}
                  disabled={isProcessing}
                >
                  {isProcessing ? "Processing..." : "Fill"}
                </Button>
              </div>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Title
            </label>
            <input
              required
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent sm:text-sm"
              placeholder="Add title"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Date
              </label>
              <input
                required
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent sm:text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Start Time
              </label>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent sm:text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                End Time
              </label>
              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent sm:text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Category
              </label>
              <select
                value={color}
                onChange={(e) => setColor(e.target.value as EventColor)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent sm:text-sm"
              >
                {COLOR_OPTIONS.map((opt) => (
                  <option key={opt.label} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Notes
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent sm:text-sm"
              placeholder="Add description"
            />
          </div>

          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-100">
            <Button variant="secondary" onClick={onClose} type="button">
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Save
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EventModal;
