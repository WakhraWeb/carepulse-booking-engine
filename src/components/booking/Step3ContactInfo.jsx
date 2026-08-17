import React from "react";
import { User, Mail, Phone, FileText } from "lucide-react";

export default function Step3ContactInfo({ formData, onUpdate, errors }) {
    const handleChange = (e) => {
        const { name, value } = e.target;
        onUpdate({ [name]: value });
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Your Contact Details</h2>
                <p className="text-sm text-gray-500 mt-1">
                    Please provide your contact information so we can confirm your booking.
                </p>
            </div>

            <div className="space-y-4">
                {/* Full Name */}
                <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-gray-700 flex items-center gap-2">
                        <User className="w-4 h-4 text-blue-600" />
                        Full Name *
                    </label>
                    <input
                        type="text"
                        name="fullName"
                        placeholder="John Doe"
                        value={formData.fullName}
                        onChange={handleChange}
                        className={`w-full p-3 rounded-xl border bg-white text-gray-900 focus:outline-none focus:ring-2 transition-all ${errors.fullName
                                ? "border-red-300 focus:ring-red-500"
                                : "border-gray-200 focus:border-blue-600 focus:ring-blue-500/20"
                            }`}
                    />
                    {errors.fullName && <p className="text-xs text-red-500 font-medium">{errors.fullName}</p>}
                </div>

                {/* Email Address */}
                <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-gray-700 flex items-center gap-2">
                        <Mail className="w-4 h-4 text-blue-600" />
                        Email Address *
                    </label>
                    <input
                        type="email"
                        name="email"
                        placeholder="johndoe@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full p-3 rounded-xl border bg-white text-gray-900 focus:outline-none focus:ring-2 transition-all ${errors.email
                                ? "border-red-300 focus:ring-red-500"
                                : "border-gray-200 focus:border-blue-600 focus:ring-blue-500/20"
                            }`}
                    />
                    {errors.email && <p className="text-xs text-red-500 font-medium">{errors.email}</p>}
                </div>

                {/* Phone Number */}
                <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-gray-700 flex items-center gap-2">
                        <Phone className="w-4 h-4 text-blue-600" />
                        Phone Number *
                    </label>
                    <input
                        type="tel"
                        name="phone"
                        placeholder="+1 (555) 000-0000"
                        value={formData.phone}
                        onChange={handleChange}
                        className={`w-full p-3 rounded-xl border bg-white text-gray-900 focus:outline-none focus:ring-2 transition-all ${errors.phone
                                ? "border-red-300 focus:ring-red-500"
                                : "border-gray-200 focus:border-blue-600 focus:ring-blue-500/20"
                            }`}
                    />
                    {errors.phone && <p className="text-xs text-red-500 font-medium">{errors.phone}</p>}
                </div>

                {/* Additional Notes (Optional) */}
                <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-gray-700 flex items-center gap-2">
                        <FileText className="w-4 h-4 text-blue-600" />
                        Additional Notes (Optional)
                    </label>
                    <textarea
                        name="notes"
                        rows="3"
                        placeholder="Any specific symptoms, requests, or questions?"
                        value={formData.notes}
                        onChange={handleChange}
                        className="w-full p-3 rounded-xl border border-gray-200 bg-white text-gray-900 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20 transition-all resize-none"
                    />
                </div>
            </div>
        </div>
    );
}