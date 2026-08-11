// Step Loader Modal Component for AI Diagnosis Workflow

export function createStepLoaderModal() {
  return `
    <div id="step-loader-modal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md hidden">
      <div class="glass-card max-w-md w-full rounded-3xl p-8 border border-white/40 shadow-2xl bg-white/95 text-center relative overflow-hidden">
        
        <!-- Top Pulse Animation -->
        <div class="relative w-24 h-24 mx-auto mb-6 flex items-center justify-center">
          <div class="absolute inset-0 rounded-full bg-brand-500/20 animate-ping"></div>
          <div class="absolute inset-2 rounded-full bg-brand-500/30 animate-pulse"></div>
          <div class="relative w-16 h-16 rounded-2xl bg-gradient-to-tr from-brand-600 to-emerald-400 text-white flex items-center justify-center shadow-lg shadow-brand-500/30">
            <i data-lucide="scan-line" class="w-8 h-8 animate-spin"></i>
          </div>
        </div>

        <h3 class="font-display font-bold text-2xl text-slate-900 mb-2">Analyzing Crop Health</h3>
        <p class="text-xs text-slate-500 mb-6 font-medium">Connecting vision intelligence with field micro-climate weather signals...</p>

        <!-- Dynamic Steps Container -->
        <div class="space-y-3 text-left">
          
          <!-- Step 1 -->
          <div id="loader-step-1" class="flex items-center gap-3 p-3 rounded-xl bg-brand-50 border border-brand-200 transition-all duration-300">
            <div class="step-icon w-6 h-6 rounded-full bg-brand-600 text-white flex items-center justify-center text-xs font-bold shrink-0">
              <i data-lucide="loader-2" class="w-3.5 h-3.5 animate-spin"></i>
            </div>
            <span class="text-xs font-semibold text-brand-900">AI is examining your crop leaf surface...</span>
          </div>

          <!-- Step 2 -->
          <div id="loader-step-2" class="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-400 transition-all duration-300 opacity-60">
            <div class="step-icon w-6 h-6 rounded-full bg-slate-300 text-white flex items-center justify-center text-xs font-bold shrink-0">
              2
            </div>
            <span class="text-xs font-semibold text-slate-700">Checking disease patterns & pathogen signatures...</span>
          </div>

          <!-- Step 3 -->
          <div id="loader-step-3" class="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-400 transition-all duration-300 opacity-60">
            <div class="step-icon w-6 h-6 rounded-full bg-slate-300 text-white flex items-center justify-center text-xs font-bold shrink-0">
              3
            </div>
            <span class="text-xs font-semibold text-slate-700">Combining crop diagnosis with live weather conditions...</span>
          </div>
        </div>

        <div class="mt-6 pt-4 border-t border-slate-100 flex items-center justify-center gap-2 text-[11px] text-slate-600 font-medium">
          <i data-lucide="shield-check" class="w-3.5 h-3.5 text-brand-600"></i>
          <span>AgriGuard Agronomic Advisory Engine v1.0</span>
        </div>
      </div>
    </div>
  `;
}

export function animateStepLoader(onComplete) {
  const modal = document.getElementById('step-loader-modal');
  const step1 = document.getElementById('loader-step-1');
  const step2 = document.getElementById('loader-step-2');
  const step3 = document.getElementById('loader-step-3');

  if (!modal) return;

  modal.classList.remove('hidden');

  // Reset steps
  const resetStep = (el, num) => {
    el.className = "flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-400 opacity-60 transition-all duration-300";
    el.querySelector('.step-icon').innerHTML = `${num}`;
    el.querySelector('.step-icon').className = "step-icon w-6 h-6 rounded-full bg-slate-300 text-white flex items-center justify-center text-xs font-bold shrink-0";
  };

  const setStepActive = (el) => {
    el.className = "flex items-center gap-3 p-3 rounded-xl bg-brand-50 border border-brand-200 transition-all duration-300 opacity-100 scale-[1.02]";
    el.querySelector('.step-icon').innerHTML = `<i data-lucide="loader-2" class="w-3.5 h-3.5 animate-spin"></i>`;
    el.querySelector('.step-icon').className = "step-icon w-6 h-6 rounded-full bg-brand-600 text-white flex items-center justify-center text-xs font-bold shrink-0";
    if (window.lucide) window.lucide.createIcons();
  };

  const setStepDone = (el) => {
    el.className = "flex items-center gap-3 p-3 rounded-xl bg-emerald-50 border border-emerald-200 transition-all duration-300 opacity-100";
    el.querySelector('.step-icon').innerHTML = `<i data-lucide="check" class="w-3.5 h-3.5"></i>`;
    el.querySelector('.step-icon').className = "step-icon w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold shrink-0";
    if (window.lucide) window.lucide.createIcons();
  };

  // Step 1 Active
  setStepActive(step1);
  resetStep(step2, 2);
  resetStep(step3, 3);

  setTimeout(() => {
    // Step 2 Active
    setStepDone(step1);
    setStepActive(step2);

    setTimeout(() => {
      // Step 3 Active
      setStepDone(step2);
      setStepActive(step3);

      setTimeout(() => {
        setStepDone(step3);
        setTimeout(() => {
          modal.classList.add('hidden');
          if (onComplete) onComplete();
        }, 500);
      }, 900);
    }, 900);
  }, 900);
}
