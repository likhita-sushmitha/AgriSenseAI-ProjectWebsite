// Results Page Component

import { createHourlyTimeline } from '../components/HourlyTimeline.js';
import { reportStorage } from '../services/reportStorage.js';

export function createResultsPage(diagnosisResult, actionTimingData, onSaveReportSuccess) {
  if (!diagnosisResult) {
    return `
      <div class="max-w-md mx-auto text-center py-20 space-y-4">
        <div class="w-16 h-16 rounded-2xl bg-amber-100 text-amber-600 mx-auto flex items-center justify-center">
          <i data-lucide="alert-circle" class="w-8 h-8"></i>
        </div>
        <h2 class="font-display font-bold text-2xl text-slate-900">No Diagnosis Results Found</h2>
        <p class="text-sm text-slate-500 font-medium">Please run a crop diagnosis first by uploading a leaf photo.</p>
        <a href="#/diagnose" class="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-600 text-white font-bold text-sm shadow-md">
          <i data-lucide="camera" class="w-4 h-4"></i>
          <span>Go to Crop Diagnosis</span>
        </a>
      </div>
    `;
  }

  const { crop, diagnosis, confidence, severity, symptoms, recommendedActions, warning, uploadedImage, location } = diagnosisResult;

  const confidencePercent = Math.round((confidence || 0.92) * 100);
  
  const severityBadgeClass = severity === 'High' || severity === 'Critical' ? 'bg-rose-100 text-rose-800 border-rose-300' :
                             severity === 'Moderate' ? 'bg-amber-100 text-amber-800 border-amber-300' :
                             'bg-emerald-100 text-emerald-800 border-emerald-300';

  return `
    <div class="max-w-5xl mx-auto space-y-8 pb-20 print-full-width">
      
      <!-- Top Action Bar (Save / Print / Share) -->
      <div class="flex items-center justify-between no-print">
        <a href="#/diagnose" class="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900">
          <i data-lucide="arrow-left" class="w-4 h-4"></i>
          <span>Analyze Another Crop</span>
        </a>

        <div class="flex items-center gap-2">
          <button id="save-report-btn" class="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs shadow-sm transition-all flex items-center gap-2">
            <i data-lucide="bookmark" class="w-4 h-4"></i>
            <span>Save to My Reports</span>
          </button>

          <button id="print-report-btn" class="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-xs shadow-xs hover:bg-slate-50 flex items-center gap-1.5">
            <i data-lucide="printer" class="w-4 h-4 text-slate-500"></i>
            <span>Print Report</span>
          </button>
        </div>
      </div>

      <!-- STEP 8: AI ADVISORY SUMMARY CARD (TOP HIGH-VISIBILITY CARD) -->
      <section class="rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-brand-900 via-brand-950 to-slate-900 text-white shadow-xl border border-brand-800 relative overflow-hidden">
        <div class="absolute -right-16 -top-16 w-64 h-64 bg-brand-500/20 rounded-full blur-3xl pointer-events-none"></div>

        <div class="relative z-10 space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-brand-800/80 pb-4">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-2xl bg-brand-500 text-white flex items-center justify-center text-xl font-bold shadow-md shadow-brand-500/30">
                🌱
              </div>
              <div>
                <span class="text-xs font-bold text-brand-400 tracking-wider uppercase">AgriGuard Executive Summary</span>
                <h2 class="font-display font-extrabold text-2xl sm:text-3xl text-white">Your Crop Health Advisory</h2>
              </div>
            </div>

            <div class="flex items-center gap-2 self-start sm:self-auto">
              <span class="px-3 py-1 rounded-full text-xs font-bold bg-white/10 border border-white/20 text-brand-200">
                📍 ${location || 'Field Location'}
              </span>
              <span class="px-3 py-1 rounded-full text-xs font-bold bg-brand-500 text-white">
                ${confidencePercent}% Confidence
              </span>
            </div>
          </div>

          <!-- Summary Grid -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div class="bg-white/10 p-3.5 rounded-2xl backdrop-blur-xs border border-white/10">
              <span class="text-brand-300 block font-medium">Target Crop</span>
              <span class="text-base font-bold text-white mt-0.5 block">${crop}</span>
            </div>
            <div class="bg-white/10 p-3.5 rounded-2xl backdrop-blur-xs border border-white/10">
              <span class="text-brand-300 block font-medium">Likely Issue</span>
              <span class="text-base font-bold text-emerald-300 mt-0.5 block truncate" title="${diagnosis}">${diagnosis}</span>
            </div>
            <div class="bg-white/10 p-3.5 rounded-2xl backdrop-blur-xs border border-white/10">
              <span class="text-brand-300 block font-medium">Severity Level</span>
              <span class="text-base font-bold text-amber-300 mt-0.5 block">${severity || 'Moderate'}</span>
            </div>
            <div class="bg-white/10 p-3.5 rounded-2xl backdrop-blur-xs border border-white/10">
              <span class="text-brand-300 block font-medium">AI Confidence</span>
              <span class="text-base font-bold text-white mt-0.5 block">${confidencePercent}%</span>
            </div>
          </div>

          <!-- Executive Key Callouts -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-xs">
            <div class="p-4 rounded-2xl bg-brand-900/60 border border-brand-700/60 space-y-1">
              <span class="font-bold text-brand-300 flex items-center gap-1.5">
                <i data-lucide="check-circle-2" class="w-4 h-4 text-brand-400"></i> What to do now
              </span>
              <p class="text-slate-200 leading-relaxed font-medium">
                ${recommendedActions?.immediate?.[0] || 'Remove heavily affected leaves and improve airflow around crop canopy.'}
              </p>
            </div>

            <div class="p-4 rounded-2xl bg-emerald-950/60 border border-emerald-700/60 space-y-1">
              <span class="font-bold text-emerald-300 flex items-center gap-1.5">
                <i data-lucide="cloud-sun" class="w-4 h-4 text-emerald-400"></i> When to act
              </span>
              <p class="text-slate-200 leading-relaxed font-medium">
                ${actionTimingData?.recommendedTime || 'Tomorrow morning'}, when rainfall probability and wind conditions are lower.
              </p>
            </div>

            <div class="p-4 rounded-2xl bg-amber-950/60 border border-amber-700/60 space-y-1">
              <span class="font-bold text-amber-300 flex items-center gap-1.5">
                <i data-lucide="alert-triangle" class="w-4 h-4 text-amber-400"></i> Weather warning
              </span>
              <p class="text-slate-200 leading-relaxed font-medium">
                ${warning || 'Rain is expected later today, so avoid foliar spray treatment before rainfall.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- STEP 3: DIAGNOSIS BREAKDOWN & DETECTED SYMPTOMS -->
      <section class="glass-card rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div class="flex items-center justify-between border-b border-slate-100 pb-4">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center font-bold">
              <i data-lucide="microscope" class="w-5 h-5"></i>
            </div>
            <div>
              <h3 class="font-display font-bold text-xl text-slate-900">AI Pathologist Diagnosis</h3>
              <p class="text-xs text-slate-500 font-medium">Visual symptom pattern matching & lesion analysis</p>
            </div>
          </div>

          <span class="px-3 py-1 rounded-full text-xs font-bold border ${severityBadgeClass}">
            Severity: ${severity || 'Moderate'}
          </span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          
          <!-- Uploaded Leaf Photo Preview -->
          <div class="space-y-2">
            <div class="relative rounded-2xl overflow-hidden shadow-md border border-slate-200 h-56 bg-slate-900 group">
              <img src="${uploadedImage}" alt="Uploaded Crop Leaf" class="w-full h-full object-cover">
              <div class="absolute bottom-2 left-2 px-2.5 py-1 rounded-md text-[10px] font-bold bg-slate-900/80 text-white backdrop-blur-xs">
                Field Sample • ${crop}
              </div>
            </div>
            <p class="text-[11px] text-slate-400 text-center font-medium">Uploaded Crop Leaf Photograph</p>
          </div>

          <!-- Disease Details & Farmer Symptoms -->
          <div class="md:col-span-2 space-y-5">
            <div>
              <div class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Identified Disease</div>
              <h4 class="text-2xl font-extrabold font-display text-slate-900 flex items-center gap-3">
                <span>${diagnosis}</span>
              </h4>
            </div>

            <!-- What We Detected Section -->
            <div class="space-y-3">
              <h5 class="text-sm font-bold text-slate-800 flex items-center gap-2">
                <i data-lucide="eye" class="w-4 h-4 text-brand-600"></i>
                <span>What We Detected (Simple Farmer Language)</span>
              </h5>
              
              <ul class="space-y-2">
                ${(symptoms || []).map(symptom => `
                  <li class="flex items-start gap-2.5 text-xs text-slate-700 font-medium p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                    <i data-lucide="check-circle" class="w-4 h-4 text-brand-600 shrink-0 mt-0.5"></i>
                    <span>${symptom}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <!-- STEP 5: WEATHER-AWARE ACTION TIMING TIMELINE -->
      <section>
        ${createHourlyTimeline(actionTimingData)}
      </section>

      <!-- STEP 4: TREATMENT RECOMMENDATIONS & SAFETY REMINDERS -->
      <section class="glass-card rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div class="flex items-center gap-3 border-b border-slate-100 pb-4">
          <div class="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
            <i data-lucide="shield-check" class="w-5 h-5"></i>
          </div>
          <div>
            <h3 class="font-display font-bold text-xl text-slate-900">Recommended Agronomic Treatment Plan</h3>
            <p class="text-xs text-slate-500 font-medium">Safe cultural management & chemical advisory principles</p>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <!-- Immediate Actions -->
          <div class="p-5 rounded-2xl bg-brand-50/60 border border-brand-200/80 space-y-3">
            <h4 class="font-bold text-sm text-brand-900 flex items-center gap-2">
              <i data-lucide="zap" class="w-4 h-4 text-brand-600"></i>
              <span>Immediate Cultural Actions</span>
            </h4>
            <ul class="space-y-2 text-xs text-slate-800">
              ${(recommendedActions?.immediate || [
                'Remove heavily affected leaves and destroy them far from field.',
                'Improve airflow around plants by pruning dense lower foliage.',
                'Avoid unnecessary overhead foliage watering.'
              ]).map(act => `
                <li class="flex items-start gap-2 font-medium">
                  <span class="w-1.5 h-1.5 rounded-full bg-brand-600 mt-1.5 shrink-0"></span>
                  <span>${act}</span>
                </li>
              `).join('')}
            </ul>
          </div>

          <!-- Cultural / Biological & Chemical Advisory -->
          <div class="p-5 rounded-2xl bg-amber-50/60 border border-amber-200/80 space-y-3">
            <h4 class="font-bold text-sm text-amber-950 flex items-center gap-2">
              <i data-lucide="flask-conical" class="w-4 h-4 text-amber-700"></i>
              <span>Treatment & Chemical Guidance</span>
            </h4>
            
            <p class="text-xs text-slate-800 font-medium">
              ${recommendedActions?.culturalBiological?.[0] || 'Apply bio-fungicides or neem oil solutions during cool morning hours.'}
            </p>

            <div class="p-3 rounded-xl bg-white border border-amber-200 text-xs text-amber-900 font-semibold space-y-1 shadow-xs">
              <div class="flex items-center gap-1.5 text-amber-800 font-bold">
                <i data-lucide="alert-circle" class="w-4 h-4 text-amber-600"></i>
                <span>Chemical Product Notice</span>
              </div>
              <p class="font-medium text-slate-700">
                "${recommendedActions?.chemicalAdvisory || 'For chemical treatment, consult your local agricultural officer or use a locally approved product according to its label.'}"
              </p>
            </div>
          </div>
        </div>

        <!-- STEP 14: SAFETY REMINDER BANNER -->
        <div class="p-4 rounded-2xl bg-slate-900 text-slate-200 text-xs flex items-start gap-3 border border-slate-800 shadow-md">
          <i data-lucide="shield-alert" class="w-5 h-5 text-amber-400 shrink-0 mt-0.5"></i>
          <div class="space-y-1">
            <span class="font-bold text-white block text-sm">Official Agronomic Safety Reminder</span>
            <p class="text-slate-300 font-medium">
              "AI-generated preliminary diagnosis. Always follow the product label and local agricultural guidance. For serious crop damage or uncertain diagnosis, consult a qualified agricultural extension officer."
            </p>
          </div>
        </div>
      </section>

    </div>
  `;
}

export function setupResultsEvents(diagnosisResult, actionTimingData, onSaveSuccess) {
  const saveBtn = document.getElementById('save-report-btn');
  const printBtn = document.getElementById('print-report-btn');

  if (saveBtn) {
    saveBtn.addEventListener('click', () => {
      const saved = reportStorage.saveReport({
        crop: diagnosisResult.crop,
        location: diagnosisResult.location,
        uploadedImage: diagnosisResult.uploadedImage,
        diagnosis: diagnosisResult.diagnosis,
        confidence: diagnosisResult.confidence,
        severity: diagnosisResult.severity,
        symptoms: diagnosisResult.symptoms,
        recommendedActions: diagnosisResult.recommendedActions,
        warning: diagnosisResult.warning,
        weatherRecommendation: {
          recommendedTime: actionTimingData?.recommendedTime || 'Tomorrow morning',
          reason: actionTimingData?.reason || 'Favorable weather'
        }
      });

      if (saved) {
        saveBtn.innerHTML = `<i data-lucide="check" class="w-4 h-4"></i><span>Saved to Reports!</span>`;
        saveBtn.className = "px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs shadow-sm flex items-center gap-2";
        if (window.lucide) window.lucide.createIcons();
        if (onSaveSuccess) onSaveSuccess();
      }
    });
  }

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }
}
