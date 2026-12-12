import React from "react";
import { Check, Clock } from "lucide-react";
import { SERVICES_DATA } from "../../data/bookingData";

export default function Step1ServiceSelect({ selectedService, onSelect, error }) {
    const handleKeyDown = (e, service) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect(service);
        }
    };

    return (
        <div className="space-y-4">
            <div>
                <h2 className="text-xl font-bold text-gray-900">Select a Service</h2>
                <p className="text-sm text-gray-500 mt-1">
                    Choose the service you would like to book today.
                </p>
            </div>

            {error && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {SERVICES_DATA.map((service) => {
                    const isSelected = selectedService?.id === service.id;

                    return (
                        <div
                            key={service.id}
                            tabIndex={0}
                            role="button"
                            aria-pressed={isSelected}
                            onClick={() => onSelect(service)}
                            onKeyDown={(e) => handleKeyDown(e, service)}
                            className={`p-4 rounded-xl border transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 ${isSelected
                                ? "border-blue-600 bg-blue-50/40 shadow-sm"
                                : "border-gray-200 hover:border-gray-300 bg-white"
                                }`}
                        >
                            <div className="flex items-start justify-between">
                                <div>
                                    <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">
                                        {service.category}
                                    </span>
                                    <h3 className="font-semibold text-gray-900 mt-2">
                                        {service.title}
                                    </h3>
                                </div>

                                <div
                                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${isSelected
                                        ? "border-blue-600 bg-blue-600 text-white"
                                        : "border-gray-300"
                                        }`}
                                >
                                    {isSelected && <Check className="w-3.5 h-3.5 stroke-3" />}
                                </div>
                            </div>

                            <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100 text-sm text-gray-500">
                                <div className="flex items-center gap-1.5">
                                    <Clock className="w-4 h-4 text-gray-400" />
                                    <span>{service.duration}</span>
                                </div>
                                <span className="font-bold text-gray-900 text-base">
                                    ${service.price}
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}