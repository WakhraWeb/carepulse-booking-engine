import React from "react";
import { CheckCircle, Calendar, Clock, User, Phone, MessageSquare } from "lucide-react";

export default function Step4Confirmation({ formData }) {
    const { selectedService, date, timeSlot, fullName, phone, notes } = formData;

    // Clinic / Business Owner Phone Number (Format without + or spaces)
    const CLINIC_WHATSAPP_NUMBER = "1234567890"; // Replace with real business number

    // Dynamic WhatsApp Query Message Generator
     const generateWhatsAppLink = () => {
        const textMessage = [
            "*New Appointment Request - CarePulse*",
            "",
            `Service: ${selectedService?.title || ""}`,
            `Price: $${selectedService?.price ?? 0}`,
            `Date: ${date || ""}`,
            `Time: ${timeSlot || ""}`,
            "",
            `Patient Name: ${fullName || ""}`,
            `Phone: ${phone || ""}`,
            notes ? `Notes: ${notes}` : null,
            "",
            "Please confirm my appointment slot.",
        ]
            .filter((line) => line !== null)
            .join("\n");

        const encodedMessage = encodeURIComponent(textMessage);
        return `https://wa.me/${CLINIC_WHATSAPP_NUMBER}?text=${encodedMessage}`;
    };

    return (
        <div className="space-y-6 text-center sm:text-left">
            <div className="flex flex-col items-center sm:items-start space-y-2">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                    <CheckCircle className="w-7 h-7" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Booking Summary</h2>
                <p className="text-sm text-gray-500">
                    Review your details below and confirm via WhatsApp to lock in your slot.
                </p>
            </div>

            {/* Structured Card View */}
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-4">
                {/* Service Details */}
                <div className="flex justify-between items-center border-b border-gray-200 pb-3">
                    <div>
                        <span className="text-xs font-semibold px-2 py-0.5 rounded bg-blue-100 text-blue-700">
                            {selectedService?.category}
                        </span>
                        <h3 className="font-bold text-gray-900 mt-1">{selectedService?.title}</h3>
                    </div>
                    <span className="text-xl font-extrabold text-blue-600">${selectedService?.price}</span>
                </div>

                {/* Date & Time Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700">
                    <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span><strong>Date:</strong> {date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span><strong>Time:</strong> {timeSlot}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-gray-400" />
                        <span><strong>Name:</strong> {fullName}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-gray-400" />
                        <span><strong>Phone:</strong> {phone}</span>
                    </div>
                </div>

                {notes && (
                    <div className="border-t border-gray-200 pt-3 text-xs text-gray-600">
                        <strong>Notes:</strong> {notes}
                    </div>
                )}
            </div>

            {/* Action Button */}
            <div className="pt-2">
                <a
                    href={generateWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl transition-all shadow-md shadow-emerald-600/20"
                >
                    <MessageSquare className="w-5 h-5 fill-white" />
                    Confirm Booking via WhatsApp
                </a>
            </div>
        </div>
    );
}