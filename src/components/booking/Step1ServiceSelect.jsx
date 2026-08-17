import React from "react";
import { SERVICES_DATA } from "../../data/bookingData";
import { CheckCircle2, Clock } from "lucide-react";

export default function Step1ServiceSelect({ selectedService, onSelect, error }) {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Select a Service</h2>
                <p className="text-sm text-gray-500 mt-1">
                    Choose the healthcare service you wish to schedule today.
                </p>
            </div>

            {error && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm font-medium">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 gap-4">
                {SERVICES_DATA.map((service) => {
                    const isSelected = selectedService?.id === service.id;

                    return (
                        <div
                            key={service.id}
                            onClick={() => onSelect(service)}
                            className={`relative p-5 rounded-xl border-2 cursor-pointer transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${isSelected
                                    ? "border-blue-600 bg-blue-50/40 shadow-sm"
                                    : "border-gray-200 hover:border-gray-300 bg-white"
                                }`}
                        >
                            <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-600">
                                        {service.category}
                                    </span>
                                    <span className="text-xs text-gray-400 flex items-center gap-1">
                                        <Clock className="w-3 h-3" />
                                        {service.duration}
                                    </span>
                                </div>
                                <h3 className="font-semibold text-gray-900 text-base">{service.title}</h3>
                                <p className="text-xs sm:text-sm text-gray-500">{service.description}</p>
                            </div>

                            <div className="flex items-center justify-between sm:justify-end gap-4 border-t sm:border-t-0 pt-3 sm:pt-0 border-gray-100">
                                <span className="text-lg font-bold text-gray-900">${service.price}</span>
                                <div className="w-6 h-6 flex items-center justify-center">
                                    {isSelected ? (
                                        <CheckCircle2 className="w-6 h-6 text-blue-600 fill-blue-50" />
                                    ) : (
                                        <div className="w-5 h-5 rounded-full border-2 border-gray-300" />
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}