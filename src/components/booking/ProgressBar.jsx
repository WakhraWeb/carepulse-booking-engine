import React from "react";
import { Check } from "lucide-react";

export default function ProgressBar({ currentStep }) {
    const steps = [
        { id: 1, title: "Service" },
        { id: 2, title: "Date & Time" },
        { id: 3, title: "Details" },
        { id: 4, title: "Confirm" },
    ];

    return (
        <div className="w-full mb-8">
            {/* Step Circles & Lines */}
            <div className="flex items-center justify-between relative">
                {steps.map((step, index) => {
                    const isCompleted = currentStep > step.id;
                    const isCurrent = currentStep === step.id;

                    return (
                        <React.Fragment key={step.id}>
                            {/* Step Circle Container */}
                            <div className="flex flex-col items-center z-10">
                                <div
                                    className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${isCompleted
                                            ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                                            : isCurrent
                                                ? "bg-blue-600 text-white ring-4 ring-blue-100 shadow-md"
                                                : "bg-gray-100 text-gray-400 border border-gray-200"
                                        }`}
                                >
                                    {isCompleted ? <Check className="w-5 h-5 stroke-[3]" /> : step.id}
                                </div>
                                {/* Step Title Label */}
                                <span
                                    className={`text-xs mt-2 font-medium hidden sm:block ${isCurrent || isCompleted ? "text-gray-900" : "text-gray-400"
                                        }`}
                                >
                                    {step.title}
                                </span>
                            </div>

                            {/* Connecting Line between steps */}
                            {index < steps.length - 1 && (
                                <div className="flex-1 h-1 mx-2 bg-gray-200 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-blue-600 transition-all duration-300 ease-in-out"
                                        style={{
                                            width: currentStep > step.id ? "100%" : "0%",
                                        }}
                                    />
                                </div>
                            )}
                        </React.Fragment>
                    );
                })}
            </div>
        </div>
    );
}