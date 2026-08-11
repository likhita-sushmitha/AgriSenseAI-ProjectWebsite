// Navbar Component

import { CONFIG } from '../config.js';

export function createNavbar(currentRoute = '/', onNavigate, activeLocation = CONFIG.DEFAULT_LOCATION.name, onOpenDemoModal) {
  const navItems = [
    { route: '/', label: 'Dashboard', icon: 'layout-dashboard' },
    { route: '/diagnose', label: 'Diagnose Crop', icon: 'camera' },
    { route: '/weather', label: 'Weather', icon: 'cloud-sun' },
    { route: '/history', label: 'My Reports', icon: 'file-text' },
    { route: '/about', label: 'About', icon: 'info' }
  ];

  const navHtml = `
    <header class="sticky top-0 z-40 w-full glass-card border-b border-slate-200/80 shadow-sm bg-white/90">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          
          <!-- Logo & Branding -->
          <a href="#/" class="flex items-center gap-3 group focus:outline-none">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-emerald-400 flex items-center justify-center text-white shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform">
              <i data-lucide="sprout" class="w-6 h-6"></i>
            </div>
            <div>
              <div class="flex items-center gap-2">
                <span class="font-display font-extrabold text-xl tracking-tight text-slate-900">AgriGuard <span class="text-brand-600">AI</span></span>
                <span class="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-brand-100 text-brand-800 rounded-full border border-brand-200">Hackathon</span>
              </div>
              <p class="text-xs text-slate-500 hidden sm:block font-medium">${CONFIG.TAGLINE}</p>
            </div>
          </a>

          <!-- Desktop Navigation -->
          <nav class="hidden md:flex items-center gap-1">
            ${navItems.map(item => `
              <a href="#${item.route}" data-route="${item.route}" 
                class="px-3.5 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                  currentRoute === item.route 
                    ? 'bg-brand-50 text-brand-700 font-semibold border border-brand-200/60 shadow-xs' 
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }">
                <i data-lucide="${item.icon}" class="w-4 h-4 ${currentRoute === item.route ? 'text-brand-600' : 'text-slate-400'}"></i>
                <span>${item.label}</span>
              </a>
            `).join('')}
          </nav>

          <!-- Right Action Bar -->
          <div class="flex items-center gap-2.5">
            <!-- Location Pill -->
            <button id="nav-location-btn" title="Change Location" class="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors border border-slate-200">
              <i data-lucide="map-pin" class="w-3.5 h-3.5 text-brand-600"></i>
              <span id="nav-location-name" class="max-w-[120px] truncate">${activeLocation}</span>
            </button>

            <!-- Demo Mode CTA -->
            <button id="nav-demo-btn" class="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-amber-50 text-amber-800 hover:bg-amber-100 border border-amber-300 shadow-xs transition-transform active:scale-95">
              <i data-lucide="sparkles" class="w-3.5 h-3.5 text-amber-600"></i>
              <span>Try Demo Case</span>
            </button>

            <!-- Mobile Menu Toggle -->
            <button id="mobile-menu-toggle" class="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100">
              <i data-lucide="menu" class="w-6 h-6"></i>
            </button>
          </div>
        </div>
      </div>

      <!-- Mobile Drawer Menu -->
      <div id="mobile-drawer" class="hidden md:hidden border-t border-slate-200 bg-white/95 px-4 pt-3 pb-4 space-y-1 shadow-lg">
        ${navItems.map(item => `
          <a href="#${item.route}" data-route="${item.route}" 
            class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-base font-medium ${
              currentRoute === item.route 
                ? 'bg-brand-50 text-brand-700 font-semibold' 
                : 'text-slate-700 hover:bg-slate-100'
            }">
            <i data-lucide="${item.icon}" class="w-5 h-5 ${currentRoute === item.route ? 'text-brand-600' : 'text-slate-500'}"></i>
            <span>${item.label}</span>
          </a>
        `).join('')}
        <div class="pt-3 border-t border-slate-100 flex items-center justify-between">
          <div class="flex items-center gap-1.5 text-xs text-slate-600">
            <i data-lucide="map-pin" class="w-4 h-4 text-brand-600"></i>
            <span>${activeLocation}</span>
          </div>
          <button id="mobile-demo-btn" class="px-3 py-1.5 bg-amber-500 text-white rounded-lg text-xs font-bold shadow-xs">
            ✨ Demo Cases
          </button>
        </div>
      </div>
    </header>
  `;

  return navHtml;
}

export function setupNavbarEvents(onOpenDemoModal, onNavigate) {
  // Mobile drawer toggle
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (toggleBtn && drawer) {
    toggleBtn.addEventListener('click', () => {
      drawer.classList.toggle('hidden');
    });
  }

  // Demo modal trigger
  const demoBtn = document.getElementById('nav-demo-btn');
  const mobileDemoBtn = document.getElementById('mobile-demo-btn');
  if (demoBtn) demoBtn.addEventListener('click', onOpenDemoModal);
  if (mobileDemoBtn) mobileDemoBtn.addEventListener('click', () => {
    if (drawer) drawer.classList.add('hidden');
    onOpenDemoModal();
  });
}
