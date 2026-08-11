// Weather Widget Component

export function createWeatherWidget(weatherData, locationName = 'Nashik, Maharashtra') {
  if (!weatherData || !weatherData.current) {
    return `<div class="p-6 bg-white rounded-2xl shadow-sm animate-pulse border border-slate-200">Loading weather data...</div>`;
  }

  const { current, risk } = weatherData;

  const riskBadgeClass = risk.level === 'High' ? 'bg-red-100 text-red-800 border-red-200' :
                         risk.level === 'Moderate' ? 'bg-amber-100 text-amber-800 border-amber-200' :
                         'bg-emerald-100 text-emerald-800 border-emerald-200';

  return `
    <div class="glass-card rounded-2xl p-6 border border-slate-200/80 shadow-sm relative overflow-hidden group">
      <!-- Top Decorative Glow -->
      <div class="absolute -top-12 -right-12 w-40 h-40 bg-brand-400/10 rounded-full blur-2xl pointer-events-none"></div>

      <!-- Header & Location -->
      <div class="flex items-start justify-between gap-4 mb-4">
        <div>
          <div class="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
            <i data-lucide="map-pin" class="w-3.5 h-3.5 text-brand-600"></i>
            <span>Current Field Weather</span>
          </div>
          <h3 class="text-lg font-bold font-display text-slate-900 flex items-center gap-2">
            ${locationName}
          </h3>
        </div>

        <!-- Weather Risk Badge -->
        <div class="flex flex-col items-end">
          <span class="px-3 py-1 rounded-full text-xs font-bold border ${riskBadgeClass} shadow-xs">
            ${risk.badge}
          </span>
          <span class="text-[11px] text-slate-500 mt-1 font-medium">Agronomic Risk</span>
        </div>
      </div>

      <!-- Weather Risk Explanation Banner -->
      <div class="mb-5 p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700 flex items-start gap-2.5">
        <i data-lucide="info" class="w-4 h-4 text-brand-600 shrink-0 mt-0.5"></i>
        <span>${risk.reason}</span>
      </div>

      <!-- Live Parameters Grid -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <!-- Temperature -->
        <div class="bg-white/80 p-3.5 rounded-xl border border-slate-100 flex items-center gap-3">
          <div class="w-9 h-9 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
            <i data-lucide="thermometer" class="w-5 h-5"></i>
          </div>
          <div>
            <div class="text-xs text-slate-500 font-medium">Temperature</div>
            <div class="text-base font-bold text-slate-900">${current.temp}°C</div>
          </div>
        </div>

        <!-- Humidity -->
        <div class="bg-white/80 p-3.5 rounded-xl border border-slate-100 flex items-center gap-3">
          <div class="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <i data-lucide="droplets" class="w-5 h-5"></i>
          </div>
          <div>
            <div class="text-xs text-slate-500 font-medium">Humidity</div>
            <div class="text-base font-bold text-slate-900">${current.humidity}%</div>
          </div>
        </div>

        <!-- Rain Probability -->
        <div class="bg-white/80 p-3.5 rounded-xl border border-slate-100 flex items-center gap-3">
          <div class="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
            <i data-lucide="cloud-rain" class="w-5 h-5"></i>
          </div>
          <div>
            <div class="text-xs text-slate-500 font-medium">Rain Chance</div>
            <div class="text-base font-bold text-slate-900">${current.rainProb}%</div>
          </div>
        </div>

        <!-- Wind Speed -->
        <div class="bg-white/80 p-3.5 rounded-xl border border-slate-100 flex items-center gap-3">
          <div class="w-9 h-9 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
            <i data-lucide="wind" class="w-5 h-5"></i>
          </div>
          <div>
            <div class="text-xs text-slate-500 font-medium">Wind Speed</div>
            <div class="text-base font-bold text-slate-900">${current.windSpeed} km/h</div>
          </div>
        </div>
      </div>
    </div>
  `;
}
