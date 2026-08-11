// History Page Component (My Crop Reports)

import { reportStorage } from '../services/reportStorage.js';

export function createHistoryPage(onViewReportDetail) {
  const reports = reportStorage.getAllReports();

  return `
    <div class="space-y-8 pb-16">
      
      <!-- Page Header -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mb-2">
            <i data-lucide="file-text" class="w-3.5 h-3.5 text-emerald-600"></i>
            <span>Saved Records</span>
          </div>
          <h1 class="font-display font-extrabold text-3xl text-slate-900">My Crop Reports</h1>
          <p class="text-xs text-slate-500 font-medium">Historical record of crop diagnoses, field weather signals, and treatment advisories</p>
        </div>

        <!-- Filter & Search Controls -->
        <div class="flex items-center gap-2">
          <input type="text" id="history-search-input" placeholder="Search by crop or disease..." class="px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-xs font-medium text-slate-800 shadow-xs outline-none focus:border-brand-500">
          
          <button id="clear-history-btn" class="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 font-bold text-xs border border-slate-200 transition-colors">
            Clear History
          </button>
        </div>
      </div>

      <!-- Reports List Container -->
      <div id="reports-container">
        ${reports.length === 0 ? `
          <div class="glass-card rounded-3xl p-12 text-center border border-slate-200 space-y-4">
            <div class="w-16 h-16 rounded-2xl bg-slate-100 text-slate-400 mx-auto flex items-center justify-center">
              <i data-lucide="folder-open" class="w-8 h-8"></i>
            </div>
            <h3 class="font-display font-bold text-xl text-slate-800">No Crop Reports Saved Yet</h3>
            <p class="text-xs text-slate-500 max-w-sm mx-auto font-medium">Run your first crop leaf analysis to save report history here.</p>
            <a href="#/diagnose" class="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-600 text-white font-bold text-xs shadow-md">
              <i data-lucide="camera" class="w-4 h-4"></i>
              <span>Diagnose Crop Now</span>
            </a>
          </div>
        ` : `
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            ${reports.map(report => `
              <div data-report-id="${report.id}" class="history-report-card glass-card rounded-3xl p-5 border border-slate-200 hover:border-brand-500 hover:shadow-lg transition-all cursor-pointer group flex flex-col justify-between">
                <div class="space-y-4">
                  <!-- Header -->
                  <div class="flex items-center justify-between text-xs text-slate-500">
                    <span class="font-bold text-slate-800 flex items-center gap-1.5">
                      <span class="w-2 h-2 rounded-full bg-brand-500"></span>
                      ${report.crop}
                    </span>
                    <span>${report.date}</span>
                  </div>

                  <!-- Image & Badges -->
                  <div class="relative h-40 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                    <img src="${report.uploadedImage}" alt="${report.crop}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300">
                    
                    <span class="absolute top-2 left-2 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-slate-900/80 text-white backdrop-blur-xs">
                      ${Math.round((report.confidence || 0.9) * 100)}% Confidence
                    </span>

                    <span class="absolute bottom-2 right-2 px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-500 text-white">
                      ${report.severity || 'Moderate'} Severity
                    </span>
                  </div>

                  <!-- Title & Location -->
                  <div>
                    <h4 class="font-bold font-display text-lg text-slate-900 group-hover:text-brand-600 transition-colors line-clamp-1">${report.diagnosis}</h4>
                    <p class="text-xs text-slate-500 mt-1">📍 ${report.location || 'Field Location'}</p>
                  </div>
                </div>

                <!-- Footer Action -->
                <div class="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-brand-600">
                  <span>View Full Report</span>
                  <i data-lucide="arrow-right" class="w-4 h-4 group-hover:translate-x-1 transition-transform"></i>
                </div>
              </div>
            `).join('')}
          </div>
        `}
      </div>

    </div>
  `;
}

export function setupHistoryEvents(onSelectReport) {
  const searchInput = document.getElementById('history-search-input');
  const clearBtn = document.getElementById('clear-history-btn');

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase();
      document.querySelectorAll('.history-report-card').forEach(card => {
        const text = card.textContent.toLowerCase();
        if (text.includes(q)) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      if (confirm('Are you sure you want to clear all saved crop reports?')) {
        reportStorage.clearAll();
        window.location.reload();
      }
    });
  }

  document.querySelectorAll('.history-report-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-report-id');
      const reports = reportStorage.getAllReports();
      const report = reports.find(r => r.id === id);
      if (report && onSelectReport) onSelectReport(report);
    });
  });
}
