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
    setFormData((prev) => ({ ...prev, ...fields }));
    // Clear error for updated field
    setErrors((prev) => {
      const updated = { ...prev };
      Object.keys(fields).forEach((key) => delete updated[key]);
      return updated;
    });
  };

  const validateStep = (step) => {
    const newErrors = {};

    if (step === 1 && !formData.selectedService) {
      newErrors.selectedService = "Please select a service to continue.";
    }

    if (step === 2) {
      if (!formData.date) newErrors.date = "Please select a booking date.";
      if (!formData.timeSlot) newErrors.timeSlot = "Please choose a time slot.";
    }

    if (step === 3) {
      if (!formData.fullName.trim())
        newErrors.fullName = "Full name is required.";
      if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = "Please enter a valid email address.";
      }
      if (!formData.phone.trim() || formData.phone.length < 10) {
        newErrors.phone = "Valid phone number required.";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      nextStep();
    }
  };

  return {
    currentStep,
    formData,
    errors,
    updateFormData,
    handleNext,
    prevStep,
    setCurrentStep,
  };
}
