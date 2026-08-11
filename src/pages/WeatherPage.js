// Weather Page Component (Dedicated Weather Dashboard)

import { createWeatherWidget } from '../components/WeatherWidget.js';
import { createHourlyTimeline } from '../components/HourlyTimeline.js';
import { weatherService } from '../services/weatherService.js';
import { actionTimingEngine } from '../services/actionTimingEngine.js';

export function createWeatherPage(weatherData, locationName, onLocationChange) {
  const daily = weatherData?.daily || [];
  const actionTiming = actionTimingEngine.evaluateFeasibility(weatherData?.hourly);

  return `
    <div class="space-y-8 pb-16">
      
      <!-- Page Header & Location Search -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold mb-2">
            <i data-lucide="cloud-sun" class="w-3.5 h-3.5 text-blue-600"></i>
            <span>Agronomic Weather Intelligence</span>
          </div>
          <h1 class="font-display font-extrabold text-3xl text-slate-900">Field Weather Dashboard</h1>
          <p class="text-xs text-slate-500 font-medium">Real-time local forecasts, humidity trends, and spraying feasibility indicators</p>
        </div>

        <!-- Search Location Box -->
        <form id="weather-search-form" class="relative max-w-sm w-full">
          <input type="text" id="weather-search-input" placeholder="Search city or location..." value="${locationName}" class="w-full pl-10 pr-24 py-2.5 rounded-xl border border-slate-300 bg-white font-semibold text-xs text-slate-800 shadow-xs focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none">
          <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none"></i>
          
          <button type="submit" class="absolute right-1.5 top-1 px-3 py-1.5 bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold rounded-lg transition-colors shadow-xs">
            Search
          </button>
        </form>
      </div>

      <!-- Current Weather Card -->
      <section>
        ${createWeatherWidget(weatherData, locationName)}
      </section>

      <!-- 24-Hour Spraying Feasibility Timeline -->
      <section>
        ${createHourlyTimeline(actionTiming)}
      </section>

      <!-- 5-Day Agricultural Weather Forecast -->
      <section class="glass-card rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div class="flex items-center justify-between border-b border-slate-100 pb-4">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
              <i data-lucide="calendar" class="w-5 h-5"></i>
            </div>
            <div>
              <h3 class="font-display font-bold text-xl text-slate-900">5-Day Agricultural Forecast</h3>
              <p class="text-xs text-slate-500 font-medium">Extended rainfall probability and temperature ranges for field planning</p>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-5 gap-4">
          ${daily.map((day, i) => `
            <div class="p-4 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between space-y-3 ${i === 0 ? 'ring-2 ring-brand-500/50 bg-brand-50/20' : ''}">
              <div class="flex items-center justify-between">
                <span class="font-bold text-sm text-slate-900">${day.day}</span>
                <span class="text-[11px] text-slate-400 font-medium">${day.date}</span>
              </div>

              <div class="text-center py-2">
                <div class="text-2xl font-black font-display text-slate-900">${day.maxTemp}°C</div>
                <div class="text-xs text-slate-400 font-medium">Min ${day.minTemp}°C</div>
              </div>

              <div class="space-y-1.5 text-xs">
                <div class="flex items-center justify-between text-slate-600">
                  <span class="flex items-center gap-1"><i data-lucide="cloud-rain" class="w-3 h-3 text-blue-500"></i> Rain</span>
                  <span class="font-bold">${day.rainProb}%</span>
                </div>
                <div class="flex items-center justify-between text-slate-600">
                  <span class="flex items-center gap-1"><i data-lucide="wind" class="w-3 h-3 text-teal-500"></i> Wind</span>
                  <span class="font-bold">${day.windSpeed} km/h</span>
                </div>
              </div>

              <div class="pt-2 border-t border-slate-100 text-center">
                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  day.rainProb > 40 ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                }">
                  ${day.condition || 'Partly Cloudy'}
                </span>
              </div>
            </div>
          `).join('')}
        </div>
      </section>

    </div>
  `;
}

export function setupWeatherEvents(onLocationSearch) {
  const form = document.getElementById('weather-search-form');
  const input = document.getElementById('weather-search-input');

  if (form && input) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const query = input.value.trim();
      if (!query) return;

      const results = await weatherService.searchLocation(query);
      if (results && results.length > 0) {
        const topResult = results[0];
        onLocationSearch(topResult.name, topResult.latitude, topResult.longitude);
      } else {
        alert('Location not found. Please try another city name.');
      }
    });
  }
}
