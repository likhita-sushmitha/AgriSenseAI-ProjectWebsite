// Hourly Timeline Component (Weather-Aware Action Timing)

export function createHourlyTimeline(actionTimingData) {
  if (!actionTimingData || !actionTimingData.timeline) {
    return `<div class="p-6 bg-white rounded-xl border border-slate-200">Evaluating action timing...</div>`;
  }

  const { recommendedTime, reason, timeline } = actionTimingData;

  return `
    <div class="glass-card rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6">
      
      <!-- Top Recommendation Callout Box -->
      <div class="p-5 rounded-2xl bg-gradient-to-r from-emerald-50 via-teal-50 to-emerald-100/60 border border-emerald-200/80 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
        <div class="flex items-start gap-4">
          <div class="w-12 h-12 rounded-2xl bg-brand-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-brand-600/30">
            <i data-lucide="cloud-sun" class="w-6 h-6"></i>
          </div>
          <div>
            <div class="text-xs font-bold uppercase tracking-wider text-brand-800 mb-1 flex items-center gap-1.5">
              <span>🌦 Best Time to Act</span>
              <span class="px-2 py-0.5 bg-brand-200/80 text-brand-900 rounded-full text-[10px]">AI Calculated</span>
            </div>
            <h4 class="text-xl font-bold font-display text-slate-900">
              Recommended: <span class="text-brand-700 font-extrabold">${recommendedTime}</span>
            </h4>
            <p class="text-xs text-slate-700 mt-1 font-medium max-w-xl">${reason}</p>
          </div>
        </div>

        <div class="flex items-center gap-2 self-start md:self-center">
          <span class="px-3 py-1.5 rounded-xl bg-white text-emerald-800 font-bold text-xs shadow-xs border border-emerald-200 flex items-center gap-1.5">
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            Optimal Treatment Window
          </span>
        </div>
      </div>

      <!-- Timeline Table / Visual Cards -->
      <div>
        <div class="flex items-center justify-between mb-3">
          <h5 class="text-sm font-bold font-display text-slate-800 flex items-center gap-2">
            <i data-lucide="clock" class="w-4 h-4 text-brand-600"></i>
            <span>Next 24-Hour Treatment Feasibility Timeline</span>
          </h5>
          <div class="flex items-center gap-3 text-[11px] font-semibold text-slate-600">
            <span class="flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-emerald-500"></span> 🟢 Good</span>
            <span class="flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-amber-500"></span> 🟡 Caution</span>
            <span class="flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-rose-500"></span> 🔴 Avoid</span>
          </div>
        </div>

        <!-- Scrollable Table -->
        <div class="overflow-x-auto rounded-xl border border-slate-200">
          <table class="w-full text-left border-collapse text-xs">
            <thead>
              <tr class="bg-slate-100/90 text-slate-700 font-semibold border-b border-slate-200">
                <th class="py-3 px-4">Time</th>
                <th class="py-3 px-4">Rain Prob.</th>
                <th class="py-3 px-4">Wind Speed</th>
                <th class="py-3 px-4">Temp</th>
                <th class="py-3 px-4">Recommendation</th>
                <th class="py-3 px-4">Agronomic Reason</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 bg-white">
              ${timeline.slice(0, 10).map((slot, index) => {
                const statusClass = slot.status === 'good' ? 'bg-emerald-50/70 text-emerald-900 font-semibold' :
                                    slot.status === 'caution' ? 'bg-amber-50/70 text-amber-900' :
                                    'bg-rose-50/70 text-rose-900';
                
                const pillClass = slot.status === 'good' ? 'bg-emerald-100 text-emerald-800 border-emerald-300' :
                                  slot.status === 'caution' ? 'bg-amber-100 text-amber-800 border-amber-300' :
                                  'bg-rose-100 text-rose-800 border-rose-300';

                return `
                  <tr class="hover:bg-slate-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50/40'}">
                    <td class="py-3 px-4 font-bold text-slate-800">${slot.time}</td>
                    <td class="py-3 px-4">
                      <div class="flex items-center gap-1.5">
                        <i data-lucide="cloud-rain" class="w-3.5 h-3.5 text-blue-500"></i>
                        <span>${slot.rain}</span>
                      </div>
                    </td>
                    <td class="py-3 px-4">
                      <div class="flex items-center gap-1.5">
                        <i data-lucide="wind" class="w-3.5 h-3.5 text-teal-500"></i>
                        <span>${slot.wind}</span>
                      </div>
                    </td>
                    <td class="py-3 px-4 text-slate-700">${slot.temp}</td>
                    <td class="py-3 px-4">
                      <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border ${pillClass}">
                        ${slot.badge}
                      </span>
                    </td>
                    <td class="py-3 px-4 text-slate-600 text-[11px] max-w-xs truncate">${slot.reason}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}
