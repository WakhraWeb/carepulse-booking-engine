import React from "react";
import { TIME_SLOTS } from "../../data/bookingData";
import { Calendar as CalendarIcon, Clock } from "lucide-react";

export default function Step2DateTime({ date, timeSlot, onUpdate, errors }) {
    // Get today's date formatted for min date attribute (YYYY-MM-DD)
    const today = new Date().toISOString().split("T")[0];

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Choose Date & Time</h2>
                <p className="text-sm text-gray-500 mt-1">
                    Select an available date and time slot for your appointment.
                </p>
            </div>

            {/* Date Picker Input */}
            <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 flex items-center gap-2">
                    <CalendarIcon className="w-4 h-4 text-blue-600" />
                    Select Appointment Date
                </label>
                <input
                    type="date"
                    min={today}
                    value={date}
                    onChange={(e) => onUpdate({ date: e.target.value })}
                    className={`w-full p-3 rounded-xl border bg-white text-gray-900 focus:outline-none focus:ring-2 transition-all ${errors.date
                            ? "border-red-300 focus:ring-red-500"
                            : "border-gray-200 focus:border-blue-600 focus:ring-blue-500/20"
                        }`}
                />
                {errors.date && <p className="text-xs text-red-500 font-medium">{errors.date}</p>}
            </div>

            {/* Time Slots Grid */}
            <div className="space-y-2 pt-2">
                <label className="block text-sm font-medium text-gray-700 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-blue-600" />
                    Select Available Time Slot
                </label>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {TIME_SLOTS.map((slot) => {
                        const isSelected = timeSlot === slot;

                        return (
                            <button
                                key={slot}
                                type="button"
                                onClick={() => onUpdate({ timeSlot: slot })}
                                className={`p-3 text-sm font-medium rounded-xl border transition-all text-center ${isSelected
                                        ? "border-blue-600 bg-blue-600 text-white shadow-md shadow-blue-500/20"
                                        : "border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50"
                                    }`}
                            >
                                {slot}
                            </button>
                        );
                    })}
                </div>
                {errors.timeSlot && (
                    <p className="text-xs text-red-500 font-medium mt-1">{errors.timeSlot}</p>
                )}
            </div>
        </div>
    );
}