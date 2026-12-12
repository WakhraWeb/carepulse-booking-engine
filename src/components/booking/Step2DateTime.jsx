import React from "react";
import { Clock, Calendar as CalendarIcon } from "lucide-react";
import { TIME_SLOTS } from "../../data/bookingData";

export default function Step2DateTime({
    date = "",
    timeSlot = "",
    onUpdate = () => { },
    errors = {},
}) {
    // Single handler for selecting a time slot
    const handleSlotSelect = (selectedSlot) => {
        onUpdate({ timeSlot: selectedSlot });
    };

    // Keyboard navigation (Arrow keys + Enter/Space)
    const handleSlotKeyDown = (e, index) => {
        const total = TIME_SLOTS.length;
        let nextIndex = index;

        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleSlotSelect(TIME_SLOTS[index]);
            return;
        } else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
            e.preventDefault();
            nextIndex = (index + 1) % total;
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
            e.preventDefault();
            nextIndex = (index - 1 + total) % total;
        } else {
            return; // Ignore other keys
        }

        // Update state with the newly focused time slot
        handleSlotSelect(TIME_SLOTS[nextIndex]);

        // Focus the newly selected button DOM element
        const buttons = e.currentTarget.parentElement?.querySelectorAll("button");
        if (buttons && buttons[nextIndex]) {
            buttons[nextIndex].focus();
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-xl font-bold text-gray-900">Select Date & Time</h2>
                <p className="text-sm text-gray-500 mt-1">
                    Pick a convenient date and time slot for your appointment.
                </p>
            </div>

            {/* Date Input */}
            <div>
                <label className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <CalendarIcon className="w-4 h-4 text-blue-600" /> Choose Date
                </label>
                <input
                    type="date"
                    value={date}
                    onChange={(e) => onUpdate({ date: e.target.value })}
                    className={`w-full p-3 rounded-lg border text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-1 ${errors?.date ? "border-red-500 bg-red-50/20" : "border-gray-300"
                        }`}
                />
                {errors?.date && (
                    <p className="text-xs text-red-500 mt-1">{errors.date}</p>
                )}
            </div>

            {/* Time Slots */}
            <div>
                <label className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-blue-600" /> Available Time Slots
                </label>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3" role="radiogroup" aria-label="Available Time Slots">
                    {TIME_SLOTS.map((slot, index) => {
                        const isSelected = timeSlot === slot;

                        return (
                            <button
                                key={slot}
                                type="button"
                                onClick={() => handleSlotSelect(slot)}
                                onKeyDown={(e) => handleSlotKeyDown(e, index)}
                                className={`py-2.5 px-3 rounded-lg border text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 ${isSelected
                                    ? "border-blue-600 bg-blue-600 text-white shadow-sm"
                                    : "border-gray-200 text-gray-700 hover:border-gray-300 bg-white"
                                    }`}
                            >
                                {slot}
                            </button>
                        );
                    })}
                </div>
                {errors?.timeSlot && (
                    <p className="text-xs text-red-500 mt-2">{errors.timeSlot}</p>
                )}
            </div>
        </div>
    );
}