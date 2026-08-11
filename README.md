# 🌾 AgriGuard AI — Smarter Crop Care, Better Harvests

> **Hackathon Agricultural & Climate Resilience Technology Solution**
> An AI-powered web application acting as a real-time bridge between raw field crop leaf conditions and expert agronomic guidance, combining computer vision disease diagnosis with live weather signals to score weather-aware action timing.

---

## 🌟 Overview

Farmers across the globe face compounding losses from plant diseases and unpredictable weather. Applying foliar sprays right before unexpected rainfall causes chemical wash-off, financial waste, and environmental runoff.

**AgriGuard AI** solves this problem by combining:
1. 📸 **Pathologist Vision AI**: Identifies crop leaf diseases (e.g. Early Blight, Rice Blast, Leaf Spot, Leaf Curl) and confidence levels from user leaf photos.
2. 🌦 **Live Weather Signals**: Retrieves high-resolution hourly temperature, humidity, rain probability, and wind speed data.
3. ⏱ **Weather-Aware Action Timing**: Calculates the exact hour-by-hour feasibility window (🟢 Recommended, 🟡 Caution, 🔴 Avoid) to maximize spray efficacy and prevent chemical drift or wash-off.
4. 🛡 **Safe Agronomic Advisory**: Provides immediate cultural practices alongside safe chemical referral warnings.

---

## 🚀 Key Features

* **Step 1 — Landing / Executive Dashboard (`/`)**: High-impact hero section, live field weather overview, quick demo launchers, and saved reports preview.
* **Step 2 — Crop Diagnosis (`/diagnose`)**: Interactive image upload zone (drag-and-drop, camera trigger, sample photo quick picker), crop selector, auto-location lookup, custom symptom input, and animated multi-step AI diagnosis loader.
* **Step 3 & 8 — AI Advisory Summary & Results (`/results`)**: High-visibility top advisory card, disease diagnosis, confidence score, severity indicator, annotated simple farmer symptoms, immediate cultural actions vs safe chemical guidance, and safety reminders.
* **Step 5 — Weather-Aware Action Timing (🌦 Best Time to Act)**: Dynamic calculation of optimal treatment windows with an interactive 24-48 hour hourly feasibility timeline table (🟢 Good time, 🟡 Caution, 🔴 Avoid).
* **Step 6 — Weather Dashboard (`/weather`)**: Dedicated agricultural forecast featuring live weather risk indices, 24-hour feasibility timeline, 5-day forecast, and location search.
* **Step 9 — My Crop Reports History (`/history`)**: LocalStorage-persisted past crop analyses with filtering, search, and detail modal view.
* **Step 15 — Hackathon Demo Mode**: Pre-loaded realistic demo cases (Tomato Early Blight, Rice Blast, Cotton Leaf Spot, Chilli Leaf Curl) for instant 1-click evaluation by hackathon judges.

---

## 🛠 Tech Stack

* **Frontend**: HTML5, Tailwind CSS v3, JavaScript (ES6+ Modules), Lucide Icons, Google Fonts (Outfit & Inter)
* **AI Vision Pathologist**: Google Gemini 1.5 Flash Vision API (`VITE_GEMINI_API_KEY`) + Intelligent Mock Agronomic Vision Analyzer
* **Weather & Location API**: Open-Meteo Forecast API (Free, zero key required) + OpenStreetMap Nominatim Geocoding API
* **Persistence & State**: HTML5 LocalStorage for "My Crop Reports" & Single Page Application Routing

---

## 💻 How to Run Locally

Since AgriGuard AI is built with standard web standards and Python's built-in HTTP server, no heavy npm build steps are required!

### Option 1: Using Python HTTP Server (Recommended)

1. Open PowerShell or Terminal in the project root:
   ```bash
   cd c:\Users\Home\Desktop\Hackthon
   ```
2. Start the local server:
   ```bash
   python -m http.server 5173
   ```
3. Open your browser and navigate to:
   ```
   http://localhost:5173
   ```

---

## 🔑 How to Enable Real APIs

### 1. Real Weather API (Open-Meteo)
* **Already Active Out-of-the-Box!** Open-Meteo requires no API key. AgriGuard AI automatically fetches real-time field weather forecasts for any city or GPS location.

### 2. Real AI Vision API (Google Gemini)
1. Get a free Gemini API key from [Google AI Studio](https://aistudio.google.com/).
2. Create a `.env` file or set the environment variable:
   ```env
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```
3. If no key is set, AgriGuard AI automatically utilizes its built-in **Agronomic Vision Analyzer** simulator, ensuring 100% functionality offline and during demo evaluations!

---

## ⚡ Hackathon Demo Instructions

To quickly evaluate AgriGuard AI during judging:

1. Click **"Try Demo Case"** in the top navigation bar or landing page.
2. Select any sample crop case:
   * **Tomato** — Early Blight
   * **Rice** — Rice Blast
   * **Cotton** — Leaf Spot
   * **Chilli** — Leaf Curl Virus
3. Watch the animated multi-step AI diagnosis scanner.
4. Review the generated **AI Health Advisory**, **Detected Symptoms**, **Recommended Treatment**, and **🌦 Best Time to Act** 24-hour weather timeline.
5. Click **"Save to My Reports"** to view it listed under **"My Crop Reports"**.

---

## 🛡 Agronomic Safety Disclaimer

> *"AI-generated preliminary diagnosis. Always follow the product label and local agricultural guidance. For serious crop damage or uncertain diagnosis, consult a qualified local agricultural extension officer."*
