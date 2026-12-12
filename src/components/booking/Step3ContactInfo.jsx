import React from "react";
import { User, Mail, Phone, FileText } from "lucide-react";

export default function Step3ContactInfo({
    formData,
    updateFormData,
    errors,
    onNext,
}) {
    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            onNext();
        }
    };

    return (
        <div className="space-y-6" onKeyDown={handleKeyDown}>
            <div>
                <h2 className="text-xl font-bold text-gray-900">Your Details</h2>
                <p className="text-sm text-gray-500 mt-1">
                    Please enter your contact details to complete the booking.
                </p>
            </div>

            <div className="space-y-4">
                {/* Full Name */}
                <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                        <User className="w-4 h-4 text-blue-600" /> Full Name *
                    </label>
                    <input
                        type="text"
                        placeholder="John Doe"
                        value={formData.fullName}
                        onChange={(e) => updateFormData({ fullName: e.target.value })}
                        className={`w-full p-3 rounded-lg border text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600 ${errors.fullName ? "border-red-500 bg-red-50/20" : "border-gray-300"
                            }`}
                    />
                    {errors.fullName && (
                        <p className="text-xs text-red-500 mt-1">{errors.fullName}</p>
                    )}
                </div>

                {/* Email */}
                <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                        <Mail className="w-4 h-4 text-blue-600" /> Email Address *
                    </label>
                    <input
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => updateFormData({ email: e.target.value })}
                        className={`w-full p-3 rounded-lg border text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600 ${errors.email ? "border-red-500 bg-red-50/20" : "border-gray-300"
                            }`}
                    />
                    {errors.email && (
                        <p className="text-xs text-red-500 mt-1">{errors.email}</p>
                    )}
                </div>

                {/* Phone */}
                <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                        <Phone className="w-4 h-4 text-blue-600" /> Phone Number *
                    </label>
                    <input
                        type="tel"
                        placeholder="+1 234 567 8900"
                        value={formData.phone}
                        onChange={(e) => updateFormData({ phone: e.target.value })}
                        className={`w-full p-3 rounded-lg border text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600 ${errors.phone ? "border-red-500 bg-red-50/20" : "border-gray-300"
                            }`}
                    />
                    {errors.phone && (
                        <p className="text-xs text-red-500 mt-1">{errors.phone}</p>
                    )}
                </div>

                {/* Notes (Optional) */}
                <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 flex items-center gap-2">
                        <FileText className="w-4 h-4 text-blue-600" /> Additional Notes (Optional)
                    </label>
                    <textarea
                        rows={3}
                        placeholder="Any special instructions..."
                        value={formData.notes}
                        onChange={(e) => updateFormData({ notes: e.target.value })}
                        className="w-full p-3 rounded-lg border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                </div>
            </div>
        </div>
    );
}