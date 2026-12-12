import React from "react";
import { useBookingForm } from "./hooks/useBookingForm";
import ProgressBar from "./components/booking/ProgressBar";
import SummarySidebar from "./components/booking/SummarySidebar";
import Step1ServiceSelect from "./components/booking/Step1ServiceSelect";
import Step2DateTime from "./components/booking/Step2DateTime";
import Step3ContactInfo from "./components/booking/Step3ContactInfo";
import Step4Confirmation from "./components/booking/Step4Confirmation";
import { ArrowLeft, ArrowRight, Activity } from "lucide-react";

export default function App() {
  const {
    currentStep,
    formData,
    errors,
    updateFormData,
    handleNext,
    prevStep,
  } = useBookingForm();

  return (
    <div className="min-h-screen bg-gray-100/60 font-sans text-gray-900 flex flex-col">
      {/* Top Navbar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-sm">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight text-gray-900">
                Care<span className="text-blue-600">Pulse</span>
              </span>
              <span className="hidden sm:inline-block text-xs text-gray-400 ml-2 border-l border-gray-200 pl-2">
                Medical & Service Booking
              </span>
            </div>
          </div>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-gray-600 hover:text-blue-600 transition-colors bg-gray-50 hover:bg-gray-100 px-3 py-1.5 rounded-lg border border-gray-200"
          >
            GitHub Repo
          </a>
        </div>
      </header>

      {/* Main Content Area */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (currentStep < 4) {
            handleNext();
          }
        }}
        className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Main Booking Form Card */}
          <div className="lg:col-span-8 bg-white border border-gray-200/80 rounded-2xl p-5 sm:p-8 shadow-sm">
            {/* Progress Bar Header */}
            <ProgressBar currentStep={currentStep} />

            {/* Dynamic Step Rendering */}
            <div className="mt-6 min-h-90">
              {currentStep === 1 && (
                <Step1ServiceSelect
                  selectedService={formData.selectedService}
                  onSelect={(service) => updateFormData({ selectedService: service })}
                  error={errors.selectedService}
                />
              )}

              {currentStep === 2 && (
                <Step2DateTime
                  date={formData.date}
                  timeSlot={formData.timeSlot}
                  onUpdate={updateFormData}
                  errors={errors}
                />
              )}

              {currentStep === 3 && (
                <Step3ContactInfo
                  formData={formData}
                  onUpdate={updateFormData}
                  errors={errors}
                />
              )}

              {currentStep === 4 && (
                <Step4Confirmation formData={formData} />
              )}
            </div>

            {/* Navigation Buttons Controls */}
            <div className="mt-8 pt-5 border-t border-gray-100 flex items-center justify-between">
              {currentStep > 1 && currentStep < 4 ? (
                <button
                  type="button"
                  onClick={prevStep}
                  className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-xl transition-all"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
              ) : (
                <div />
              )}

              {currentStep < 4 && (
                <button
                  type="submit"
                  className="flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-all shadow-md shadow-blue-500/20 ml-auto focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
                >
                  Next Step <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Sticky Summary Sidebar */}
          <div className="lg:col-span-4">
            <SummarySidebar formData={formData} />
          </div>

        </div>
      </form>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-4 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-xs text-gray-400">
          CarePulse Booking Engine — Client Showcase Project
        </div>
      </footer>
    </div>
  );
}