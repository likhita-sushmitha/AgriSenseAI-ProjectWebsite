// Footer Component

import { CONFIG } from '../config.js';

export function createFooter() {
  return `
    <footer class="mt-auto bg-slate-900 text-slate-400 border-t border-slate-800 text-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          <!-- Column 1: Brand & Mission -->
          <div class="md:col-span-2 space-y-4">
            <div class="flex items-center gap-3">
              <div class="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center text-white font-bold">
                <i data-lucide="sprout" class="w-5 h-5"></i>
              </div>
              <span class="font-display font-bold text-xl text-white">AgriGuard <span class="text-brand-400">AI</span></span>
            </div>
            <p class="text-slate-400 text-sm max-w-md">
              Bridging raw agricultural field conditions with computer vision and weather intelligence to provide localized, weather-aware agronomic action timing.
            </p>
            <div class="flex items-center gap-2 text-xs text-amber-400 bg-amber-950/60 border border-amber-800/80 px-3 py-2 rounded-lg">
              <i data-lucide="shield-alert" class="w-4 h-4 shrink-0"></i>
              <span>AI-generated preliminary diagnosis. Always consult certified agricultural extension officers before applying heavy treatments.</span>
            </div>
          </div>

          <!-- Column 2: Quick Links -->
          <div>
            <h4 class="font-display font-semibold text-white mb-3 text-base">Quick Links</h4>
            <ul class="space-y-2">
              <li><a href="#/" class="hover:text-brand-400 transition-colors">Dashboard</a></li>
              <li><a href="#/diagnose" class="hover:text-brand-400 transition-colors">Crop Diagnosis</a></li>
              <li><a href="#/weather" class="hover:text-brand-400 transition-colors">Weather Intelligence</a></li>
              <li><a href="#/history" class="hover:text-brand-400 transition-colors">My Crop Reports</a></li>
              <li><a href="#/about" class="hover:text-brand-400 transition-colors">Methodology & About</a></li>
            </ul>
          </div>

          <!-- Column 3: Weather & Vision Engines -->
          <div>
            <h4 class="font-display font-semibold text-white mb-3 text-base">Technology</h4>
            <ul class="space-y-2 text-xs">
              <li class="flex items-center gap-2">
                <span class="w-2 h-2 rounded-full bg-brand-500"></span>
                <span>Gemini Vision AI Engine</span>
              </li>
              <li class="flex items-center gap-2">
                <span class="w-2 h-2 rounded-full bg-blue-500"></span>
                <span>Open-Meteo Live Forecast</span>
              </li>
              <li class="flex items-center gap-2">
                <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span>Action Timing Evaluator</span>
              </li>
              <li class="flex items-center gap-2">
                <span class="w-2 h-2 rounded-full bg-amber-500"></span>
                <span>OpenStreetMap Geocoding</span>
              </li>
            </ul>
          </div>
        </div>

        <div class="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© 2026 AgriGuard AI. Designed for Hackathon Evaluation.</p>
          <div class="flex items-center gap-4">
            <span class="text-slate-400">Status: <span class="text-emerald-400 font-semibold">🟢 Systems Operational</span></span>
          </div>
        </div>
      </div>
    </footer>
  `;
}
