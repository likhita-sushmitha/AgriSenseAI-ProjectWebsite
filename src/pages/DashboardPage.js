// Dashboard Page Component (Landing Page)

import { CONFIG } from '../config.js';
import { createWeatherWidget } from '../components/WeatherWidget.js';

export function createDashboardPage(weatherData, reports = [], onOpenDemoModal) {
  const recentReports = reports.slice(0, 3);

  return `
    <div class="space-y-10 pb-16">
      
      <!-- Hero Banner -->
      <section class="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 via-brand-950 to-slate-900 text-white p-8 sm:p-12 lg:p-16 shadow-xl border border-slate-800">
        <!-- Background Radial Glow & Grid -->
        <div class="absolute inset-0 bg-radial-gradient opacity-60"></div>
        <div class="absolute -right-20 -bottom-20 w-96 h-96 bg-brand-500/20 rounded-full blur-3xl pointer-events-none"></div>

        <div class="relative z-10 max-w-3xl space-y-6">
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/20 text-brand-300 font-semibold text-xs border border-brand-500/30 backdrop-blur-xs">
            <i data-lucide="sprout" class="w-4 h-4 text-brand-400"></i>
            <span>AgriGuard AI • Next-Gen Agronomic Guidance</span>
          </div>

          <h1 class="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-none">
            Smarter crop care.<br>
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 via-emerald-300 to-teal-200">Better harvests.</span>
          </h1>

          <p class="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-normal">
            AgriGuard AI connects raw field photos with real-time weather signals to provide instant disease diagnosis, treatment recommendations, and the exact weather-aware time to take action.
          </p>

          <div class="pt-2 flex flex-wrap items-center gap-4">
            <a href="#/diagnose" class="px-7 py-4 rounded-2xl bg-gradient-to-r from-brand-500 to-emerald-600 hover:from-brand-600 hover:to-emerald-700 text-white font-bold text-base shadow-lg shadow-brand-600/30 transition-all hover:scale-[1.02] active:scale-95 flex items-center gap-3 group">
              <i data-lucide="camera" class="w-5 h-5 group-hover:rotate-12 transition-transform"></i>
              <span>Check My Crop</span>
              <i data-lucide="arrow-right" class="w-5 h-5 group-hover:translate-x-1 transition-transform"></i>
            </a>

            <button id="hero-demo-btn" class="px-6 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm backdrop-blur-md border border-white/20 transition-all flex items-center gap-2">
              <i data-lucide="sparkles" class="w-4 h-4 text-amber-400"></i>
              <span>Try Demo Case</span>
            </button>
          </div>
        </div>

        <!-- Floating Feature Badges -->
        <div class="mt-10 pt-8 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs text-slate-300 font-medium">
          <div class="flex items-center gap-2">
            <i data-lucide="scan-line" class="w-4 h-4 text-brand-400"></i>
            <span>AI Pathologist Vision</span>
          </div>
          <div class="flex items-center gap-2">
            <i data-lucide="cloud-rain" class="w-4 h-4 text-blue-400"></i>
            <span>Live Weather Signals</span>
          </div>
          <div class="flex items-center gap-2">
            <i data-lucide="clock" class="w-4 h-4 text-emerald-400"></i>
            <span>Optimal Action Timing</span>
          </div>
          <div class="flex items-center gap-2">
            <i data-lucide="shield-check" class="w-4 h-4 text-amber-400"></i>
            <span>Safe Agronomic Guidance</span>
          </div>
        </div>
      </section>

      <!-- Weather Overview Section -->
      <section class="space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <h2 class="font-display font-bold text-2xl text-slate-900">Field Weather & Risk Summary</h2>
            <p class="text-xs text-slate-500 font-medium">Real-time agricultural weather forecasts powering crop care feasibility</p>
          </div>
          <a href="#/weather" class="text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1">
            View Full Weather Dashboard <i data-lucide="chevron-right" class="w-4 h-4"></i>
          </a>
        </div>

        ${createWeatherWidget(weatherData, weatherData?.locationName || CONFIG.DEFAULT_LOCATION.name)}
      </section>

      <!-- Demo Case Quick Launcher Grid -->
      <section class="glass-card rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold mb-2">
              <i data-lucide="sparkles" class="w-3.5 h-3.5 text-amber-600"></i>
              <span>Instant Hackathon Evaluation</span>
            </div>
            <h3 class="font-display font-extrabold text-2xl text-slate-900">Try Pre-Loaded Demo Cases</h3>
            <p class="text-xs text-slate-500 font-medium">Select any common crop to test complete end-to-end diagnosis without uploading</p>
          </div>

          <button id="section-demo-btn" class="self-start sm:self-auto px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-sm transition-transform active:scale-95 flex items-center gap-2">
            <i data-lucide="layout-grid" class="w-4 h-4"></i>
            <span>Browse All Demo Cases</span>
          </button>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="demo-card-quick p-4 rounded-2xl bg-white border border-slate-200 hover:border-brand-500 hover:shadow-md transition-all cursor-pointer group" data-crop="Tomato">
            <div class="relative h-28 rounded-xl overflow-hidden mb-3 bg-slate-100">
              <img src="./public/assets/tomato.png" alt="Tomato" class="w-full h-full object-cover group-hover:scale-105 transition-transform">
              <span class="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold bg-red-500 text-white">Tomato</span>
            </div>
            <h4 class="font-bold text-sm text-slate-900 group-hover:text-brand-600">Early Blight</h4>
            <p class="text-xs text-slate-500 mt-0.5">Dark spots with yellow halos</p>
          </div>

          <div class="demo-card-quick p-4 rounded-2xl bg-white border border-slate-200 hover:border-brand-500 hover:shadow-md transition-all cursor-pointer group" data-crop="Rice">
            <div class="relative h-28 rounded-xl overflow-hidden mb-3 bg-slate-100">
              <img src="./public/assets/rice.png" alt="Rice" class="w-full h-full object-cover group-hover:scale-105 transition-transform">
              <span class="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-600 text-white">Rice</span>
            </div>
            <h4 class="font-bold text-sm text-slate-900 group-hover:text-brand-600">Rice Blast</h4>
            <p class="text-xs text-slate-500 mt-0.5">Spindle-shaped grey lesions</p>
          </div>

          <div class="demo-card-quick p-4 rounded-2xl bg-white border border-slate-200 hover:border-brand-500 hover:shadow-md transition-all cursor-pointer group" data-crop="Cotton">
            <div class="relative h-28 rounded-xl overflow-hidden mb-3 bg-slate-100">
              <img src="./public/assets/cotton.png" alt="Cotton" class="w-full h-full object-cover group-hover:scale-105 transition-transform">
              <span class="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold bg-purple-600 text-white">Cotton</span>
            </div>
            <h4 class="font-bold text-sm text-slate-900 group-hover:text-brand-600">Leaf Spot</h4>
            <p class="text-xs text-slate-500 mt-0.5">Reddish-brown leaf spots</p>
          </div>

          <div class="demo-card-quick p-4 rounded-2xl bg-white border border-slate-200 hover:border-brand-500 hover:shadow-md transition-all cursor-pointer group" data-crop="Chilli">
            <div class="relative h-28 rounded-xl overflow-hidden mb-3 bg-slate-100">
              <img src="./public/assets/chilli.png" alt="Chilli" class="w-full h-full object-cover group-hover:scale-105 transition-transform">
              <span class="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold bg-amber-600 text-white">Chilli</span>
            </div>
            <h4 class="font-bold text-sm text-slate-900 group-hover:text-brand-600">Leaf Curl Virus</h4>
            <p class="text-xs text-slate-500 mt-0.5">Upward leaf puckering</p>
          </div>
        </div>
      </section>

      <!-- Recent Crop Reports Access -->
      <section class="space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <h2 class="font-display font-bold text-2xl text-slate-900">Recent Crop Reports</h2>
            <p class="text-xs text-slate-500 font-medium">Quick access to previously saved field advisories</p>
          </div>
          <a href="#/history" class="text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1">
            View All Reports (${reports.length}) <i data-lucide="chevron-right" class="w-4 h-4"></i>
          </a>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          ${recentReports.map(report => `
            <div class="glass-card rounded-2xl p-4 border border-slate-200 hover:border-brand-300 transition-all flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between mb-3 text-xs text-slate-500">
                  <span class="font-semibold text-slate-700">🌱 ${report.crop}</span>
                  <span>${report.date}</span>
                </div>
                <h4 class="font-bold text-base text-slate-900 mb-1">${report.diagnosis}</h4>
                <div class="flex items-center gap-2 mb-3">
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-brand-100 text-brand-800">
                    ${Math.round((report.confidence || 0.9) * 100)}% Confidence
                  </span>
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">
                    Severity: ${report.severity || 'Moderate'}
                  </span>
                </div>
              </div>
              <a href="#/history" class="pt-3 border-t border-slate-100 text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1">
                Open Full Report <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
              </a>
            </div>
          `).join('')}
        </div>
      </section>

    </div>
  `;
}

export function setupDashboardEvents(onOpenDemoModal, onSelectCropDemo) {
  const heroDemoBtn = document.getElementById('hero-demo-btn');
  const sectionDemoBtn = document.getElementById('section-demo-btn');
  if (heroDemoBtn) heroDemoBtn.addEventListener('click', onOpenDemoModal);
  if (sectionDemoBtn) sectionDemoBtn.addEventListener('click', onOpenDemoModal);

  // Quick demo cards
  document.querySelectorAll('.demo-card-quick').forEach(card => {
    card.addEventListener('click', () => {
      const crop = card.getAttribute('data-crop');
      let demoId = 'demo-tomato-1';
      if (crop === 'Rice') demoId = 'demo-rice-1';
      if (crop === 'Cotton') demoId = 'demo-cotton-1';
      if (crop === 'Chilli') demoId = 'demo-chilli-1';
      if (onSelectCropDemo) onSelectCropDemo(demoId);
    });
  });
}
