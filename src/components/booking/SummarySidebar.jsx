import React from "react";
import { Clock, Calendar, User, CheckCircle2, ShieldCheck } from "lucide-react";

export default function SummarySidebar({ formData }) {
    const { selectedService, date, timeSlot, fullName } = formData;

    return (
        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 sm:p-6 space-y-6 h-fit sticky top-6">
            <div className="border-b border-gray-200 pb-4">
                <h3 className="font-bold text-gray-900 text-lg">Appointment Summary</h3>
                <p className="text-xs text-gray-500 mt-0.5">Live breakdown of your booking</p>
            </div>

            {/* Selected Service Section */}
            {selectedService ? (
                <div className="space-y-2">
                    <div className="flex justify-between items-start gap-2">
                        <div>
                            <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-100 text-blue-700">
                                {selectedService.category}
                            </span>
                            <h4 className="font-semibold text-gray-900 text-sm mt-1">{selectedService.title}</h4>
                        </div>
                        <span className="font-bold text-gray-900 text-base">${selectedService.price}</span>
                    </div>
                    <p className="text-xs text-gray-500 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-gray-400" />
                        Duration: {selectedService.duration}
                    </p>
                </div>
            ) : (
                <div className="p-4 bg-gray-100/70 rounded-xl border border-dashed border-gray-300 text-center text-xs text-gray-500">
                    No service selected yet.
                </div>
            )}

            {/* Selected Schedule Section */}
            <div className="space-y-3 pt-2 border-t border-gray-200">
                <div className="flex items-center justify-between text-xs text-gray-600">
                    <span className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        Date:
                    </span>
                    <span className="font-medium text-gray-900">{date || "Not selected"}</span>
                </div>

                <div className="flex items-center justify-between text-xs text-gray-600">
                    <span className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-gray-400" />
                        Time Slot:
                    </span>
                    <span className="font-medium text-gray-900">{timeSlot || "Not selected"}</span>
                </div>

                {fullName && (
                    <div className="flex items-center justify-between text-xs text-gray-600">
                        <span className="flex items-center gap-1.5">
                            <User className="w-4 h-4 text-gray-400" />
                            Patient:
                        </span>
                        <span className="font-medium text-gray-900 truncate max-w-[130px]">{fullName}</span>
                    </div>
                )}
            </div>

            {/* Total Calculation Card */}
            <div className="pt-4 border-t border-gray-200 space-y-2">
                <div className="flex justify-between items-center text-sm font-bold text-gray-900">
                    <span>Total Payable</span>
                    <span className="text-xl text-blue-600">${selectedService ? selectedService.price : 0}</span>
                </div>

                <div className="flex items-center gap-1.5 text-[11px] text-gray-500 pt-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>No prepayment required. Pay at clinic.</span>
                </div>
            </div>
        </div>
    );
}