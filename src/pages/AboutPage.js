// About Page Component

import { CONFIG } from '../config.js';

export function createAboutPage() {
  return `
    <div class="max-w-4xl mx-auto space-y-10 pb-16">
      
      <!-- Hero -->
      <div class="text-center space-y-4">
        <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-100 text-brand-800 text-xs font-bold">
          <i data-lucide="info" class="w-3.5 h-3.5 text-brand-600"></i>
          <span>About AgriGuard AI</span>
        </div>
        <h1 class="font-display font-extrabold text-4xl text-slate-900">Empowering Resilient Agriculture</h1>
        <p class="text-base text-slate-600 max-w-2xl mx-auto font-medium">Bridging the gap between raw field crop conditions and localized agronomic guidance through AI vision and real-time weather analytics.</p>
      </div>

      <!-- Problem & Solution Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="glass-card rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3">
          <div class="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold">
            <i data-lucide="alert-circle" class="w-5 h-5"></i>
          </div>
          <h3 class="font-display font-bold text-xl text-slate-900">The Problem</h3>
          <p class="text-xs text-slate-600 leading-relaxed font-medium">
            Farmers in developing regions face compounding threats from climate volatility and emerging crop pathogens. Identifying leaf diseases is difficult, but even when correctly diagnosed, spraying pesticides right before rainfall causes financial loss, water pollution, and chemical wash-off.
          </p>
        </div>

        <div class="glass-card rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3">
          <div class="w-10 h-10 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center font-bold">
            <i data-lucide="sparkles" class="w-5 h-5"></i>
          </div>
          <h3 class="font-display font-bold text-xl text-slate-900">The AgriGuard AI Solution</h3>
          <p class="text-xs text-slate-600 leading-relaxed font-medium">
            AgriGuard AI provides an instant, end-to-end bridge: farmers capture leaf photos, and our AI vision pathologist identifies the disease while simultaneously fetching live hourly weather data to score the exact window when application is safest and most effective.
          </p>
        </div>
      </div>

      <!-- Architecture Overview -->
      <section class="glass-card rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
        <h3 class="font-display font-bold text-2xl text-slate-900">Technical Architecture & Services</h3>
        
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
            <div class="flex items-center gap-2 text-brand-600 font-bold text-sm">
              <i data-lucide="eye" class="w-4 h-4"></i>
              <span>Computer Vision</span>
            </div>
            <p class="text-slate-600 font-medium">Gemini 1.5 Flash Vision REST API + Fallback Pathologist Model for leaf symptom pattern extraction.</p>
          </div>

          <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
            <div class="flex items-center gap-2 text-blue-600 font-bold text-sm">
              <i data-lucide="cloud-sun" class="w-4 h-4"></i>
              <span>Live Weather Engine</span>
            </div>
            <p class="text-slate-600 font-medium">Open-Meteo API for zero-config global high-resolution hourly precipitation and wind forecasts.</p>
          </div>

          <div class="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
            <div class="flex items-center gap-2 text-emerald-600 font-bold text-sm">
              <i data-lucide="clock" class="w-4 h-4"></i>
              <span>Action Timing Engine</span>
            </div>
            <p class="text-slate-600 font-medium">Agronomic scoring algorithm mapping rain, wind gusts, and temperature to 24h spraying feasibility windows.</p>
          </div>
        </div>
      </section>

      <!-- Safety Disclaimer -->
      <section class="p-6 rounded-3xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-2">
        <h4 class="font-bold text-sm text-amber-950 flex items-center gap-2">
          <i data-lucide="shield-alert" class="w-4 h-4 text-amber-600"></i>
          <span>Agronomic Safety & Responsible AI Disclaimer</span>
        </h4>
        <p class="font-medium text-amber-900 leading-relaxed">
          AgriGuard AI provides preliminary diagnostic suggestions and weather feasibility analytics. It does not replace professional agricultural extension services or laboratory sample analysis. Always consult local agricultural officers before making heavy chemical investments or crop management alterations.
        </p>
      </section>

    </div>
  `;
}
