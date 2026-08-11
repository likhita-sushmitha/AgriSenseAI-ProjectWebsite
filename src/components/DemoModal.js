// Demo Cases Modal Component

import { DEMO_CASES } from '../data/demoCases.js';

export function createDemoModal() {
  return `
    <div id="demo-modal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm hidden">
      <div class="glass-card max-w-2xl w-full rounded-3xl p-6 sm:p-8 border border-white/40 shadow-2xl bg-white/95 relative max-h-[90vh] overflow-y-auto">
        
        <!-- Close Button -->
        <button id="close-demo-modal-btn" class="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>

        <!-- Modal Header -->
        <div class="mb-6">
          <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 font-bold text-xs mb-2">
            <i data-lucide="sparkles" class="w-3.5 h-3.5 text-amber-600"></i>
            <span>Hackathon Judge Demo Suite</span>
          </div>
          <h3 class="font-display font-extrabold text-2xl text-slate-900">Select a Sample Field Case</h3>
          <p class="text-xs text-slate-500 mt-1 font-medium">Test the end-to-end AI crop vision diagnosis and weather-aware action timing without needing live camera or external uploads.</p>
        </div>

        <!-- Demo Cases Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${DEMO_CASES.map(item => `
            <div data-demo-id="${item.id}" class="demo-case-card glass-card p-4 rounded-2xl border border-slate-200 hover:border-brand-500 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between">
              <div>
                <div class="relative h-32 rounded-xl overflow-hidden mb-3 bg-slate-100">
                  <img src="${item.image}" alt="${item.crop}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300">
                  <span class="absolute top-2 left-2 px-2.5 py-0.5 rounded-md text-[11px] font-extrabold bg-slate-900/80 text-white backdrop-blur-xs">
                    ${item.crop}
                  </span>
                  <span class="absolute bottom-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-bold bg-brand-500 text-white">
                    ${item.diagnosis.confidence * 100}% Match
                  </span>
                </div>
                <h4 class="font-bold text-sm text-slate-900 group-hover:text-brand-600 transition-colors">${item.title}</h4>
                <p class="text-xs text-slate-500 mt-1 line-clamp-2">${item.symptoms}</p>
              </div>

              <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-brand-600">
                <span>📍 ${item.location}</span>
                <span class="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Analyze <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                </span>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="mt-6 pt-4 border-t border-slate-100 text-center text-xs text-slate-400">
          Clicking a demo case populates full leaf vision symptoms, weather signals, and treatment advisory instantly.
        </div>
      </div>
    </div>
  `;
}

export function setupDemoModalEvents(onSelectDemoCase) {
  const modal = document.getElementById('demo-modal');
  const closeBtn = document.getElementById('close-demo-modal-btn');
  const cards = document.querySelectorAll('.demo-case-card');

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
  }

  // Backdrop click
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.add('hidden');
    });
  }

  cards.forEach(card => {
    card.addEventListener('click', () => {
      const demoId = card.getAttribute('data-demo-id');
      if (modal) modal.classList.add('hidden');
      if (onSelectDemoCase) onSelectDemoCase(demoId);
    });
  });
}
