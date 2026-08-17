# 🏥 CarePulse — Multi-Step Service & Healthcare Booking Engine

**CarePulse** is a modern, high-converting, multi-step appointment booking application engineered for healthcare providers, clinics, and local service businesses (Dentists, Gyms, Salons, Consultants). 

Designed with a user-centric wizard flow, it drastically reduces form friction, optimizes lead collection, and triggers direct formatted WhatsApp booking requests.

---

## 🚀 Key Features & Business Impact

* **Multi-Step Form Wizard:** Breaks lengthy intake processes into digestible 4-step interactive stages, reducing user drop-off rates by up to 60%.
* **Dynamic Service & Slot Picker:** Clean UI for choosing categories, price points, appointment dates, and time slots.
* **Instant WhatsApp Checkout Integration:** Automatically constructs formatted, URL-encoded appointment summaries and routes them directly to the business owner's WhatsApp.
* **Real-Time Order Summary:** Sticky sidebar layout providing transparent price calculation and scheduling feedback.
* **Responsive & Accessible UI:** Fully tailored for seamless phone, tablet, and desktop viewports using Tailwind CSS.

---

## 🛠️ Tech Stack & Concepts Covered

* **Framework:** React.js (Bootstrapped with Vite)
* **Styling:** Tailwind CSS + Lucide Icons
* **State Architecture:** Custom React Hooks (`useBookingForm`) for step orchestration, data persistence, and form state mutation.
* **Validation:** Controlled components with custom multi-step input validation feedback.
* **JS Engineering:** URL Query String Encoding (`encodeURIComponent`), Array data filtering, and dynamic object handling.

---

## 📂 Project Architecture

```text
src/
├── components/
│   └── booking/
│       ├── Step1ServiceSelect.jsx  # Service Selection Cards
│       ├── Step2DateTime.jsx       # Date & Slot Picker
│       ├── Step3ContactInfo.jsx    # Contact Input Form
│       ├── Step4Confirmation.jsx   # Booking Summary & WhatsApp Dispatch
│       ├── ProgressBar.jsx         # Step Indicator
│       └── SummarySidebar.jsx      # Sticky Real-time Calculation
├── data/
│   └── bookingData.js              # Mock Services & Time Slots Data
├── hooks/
│   └── useBookingForm.js           # Centralized Form & Step Logic
├── App.jsx                         # App Container & Navigation Controls
└── main.jsx