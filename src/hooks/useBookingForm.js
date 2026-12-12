import { useState } from "react";

export const INITIAL_FORM_DATA = {
  selectedService: null,
  date: "",
  timeSlot: "",
  fullName: "",
  email: "",
  phone: "",
  notes: "",
};

export function useBookingForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState({});

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, 4));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

  const updateFormData = (fields) => {
    setFormData((prev) => {
      const updatedData = { ...prev, ...fields };
      return updatedData;
    });

    // Clear specific field errors when user inputs data
    setErrors((prev) => {
      const updatedErrors = { ...prev };
      Object.keys(fields).forEach((key) => delete updatedErrors[key]);
      return updatedErrors;
    });
  };

  const validateStep = (step, data = formData) => {
    const newErrors = {};

    if (step === 1 && !data.selectedService) {
      newErrors.selectedService = "Please select a service to continue.";
    }

    if (step === 2) {
      if (!data.date) newErrors.date = "Please select a booking date.";
      if (!data.timeSlot) newErrors.timeSlot = "Please choose a time slot.";
    }

    if (step === 3) {
      if (!data.fullName || !data.fullName.trim()) {
        newErrors.fullName = "Full name is required.";
      }
      if (!data.email || !/\S+@\S+\.\S+/.test(data.email)) {
        newErrors.email = "Please enter a valid email address.";
      }
      if (!data.phone || data.phone.trim().length < 10) {
        newErrors.phone = "Valid phone number (min 10 digits) required.";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    const isValid = validateStep(currentStep, formData);
    if (isValid) {
      nextStep();
    }
  };

  const resetForm = () => {
    setFormData(INITIAL_FORM_DATA);
    setErrors({});
    setCurrentStep(1);
  };

  return {
    currentStep,
    formData,
    errors,
    updateFormData,
    handleNext,
    prevStep,
    setCurrentStep,
    resetForm,
  };
}
