// Diagnose Page Component

import { CONFIG } from '../config.js';
import { weatherService } from '../services/weatherService.js';

export function createDiagnosePage(activeLocation = CONFIG.DEFAULT_LOCATION.name, prefilledData = null) {
  const cropList = ['Tomato', 'Rice', 'Cotton', 'Chilli', 'Maize', 'Other'];
  
  const currentCrop = prefilledData?.crop || 'Tomato';
  const currentDesc = prefilledData?.symptoms || '';
  const currentImg = prefilledData?.image || '';

  return `
    <div class="max-w-4xl mx-auto space-y-8 pb-16">
      
      <!-- Page Header -->
      <div class="text-center space-y-2">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-100 text-brand-800 text-xs font-bold">
          <i data-lucide="scan" class="w-3.5 h-3.5 text-brand-600"></i>
          <span>Step 2 • Crop Vision Analysis</span>
        </div>
        <h1 class="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">Upload a Photo of Your Crop Leaf</h1>
        <p class="text-sm text-slate-500 max-w-xl mx-auto font-medium">Provide a clear photo of the diseased leaf along with your crop type and field location for instant AI pathogen diagnosis and weather-aware action timing.</p>
      </div>

      <!-- Main Form Card -->
      <form id="diagnose-form" class="glass-card rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-lg space-y-8 bg-white/95">
        
        <!-- SECTION 1: Image Upload Zone -->
        <div class="space-y-3">
          <label class="block text-sm font-bold text-slate-800 flex items-center justify-between">
            <span>Crop Leaf Photo <span class="text-rose-500">*</span></span>
            <span class="text-xs text-slate-400 font-normal">Supports JPG, PNG, WEBP</span>
          </label>

          <!-- Drop Area / Preview Area -->
          <div id="upload-dropzone" class="relative border-2 border-dashed border-slate-300 hover:border-brand-500 rounded-3xl p-6 text-center transition-all bg-slate-50/60 group cursor-pointer ${currentImg ? 'border-brand-400 bg-brand-50/20' : ''}">
            <input type="file" id="leaf-image-input" accept="image/*" class="hidden">

            <!-- Empty State -->
            <div id="dropzone-empty" class="space-y-4 py-6 ${currentImg ? 'hidden' : ''}">
              <div class="w-16 h-16 rounded-2xl bg-brand-100 text-brand-600 mx-auto flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                <i data-lucide="upload-cloud" class="w-8 h-8"></i>
              </div>
              <div>
                <p class="text-base font-bold text-slate-800">Drag & drop your leaf photo here</p>
                <p class="text-xs text-slate-500 mt-1">or <span class="text-brand-600 font-bold underline">browse from your device</span></p>
              </div>
              <div class="flex items-center justify-center gap-3 text-xs text-slate-500 pt-2">
                <button type="button" id="camera-trigger-btn" class="px-3 py-1.5 rounded-lg bg-white border border-slate-200 shadow-xs hover:bg-slate-100 flex items-center gap-1.5 font-semibold text-slate-700">
                  <i data-lucide="camera" class="w-3.5 h-3.5 text-brand-600"></i>
                  <span>Take Photo</span>
                </button>
              </div>
            </div>

            <!-- Image Preview State -->
            <div id="dropzone-preview" class="relative max-w-md mx-auto rounded-2xl overflow-hidden shadow-md border border-slate-200 ${currentImg ? '' : 'hidden'}">
              <img id="preview-img-element" src="${currentImg}" alt="Leaf Preview" class="w-full h-64 object-cover">
              
              <div class="absolute inset-0 bg-slate-900/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                <button type="button" id="change-image-btn" class="px-4 py-2 bg-white text-slate-900 rounded-xl font-bold text-xs shadow-md hover:bg-slate-100">
                  Change Photo
                </button>
                <button type="button" id="remove-image-btn" class="px-4 py-2 bg-rose-600 text-white rounded-xl font-bold text-xs shadow-md hover:bg-rose-700">
                  Remove
                </button>
              </div>
            </div>
          </div>

          <!-- Sample Photo Quick Picker -->
          <div class="pt-2">
            <div class="flex items-center justify-between text-xs text-slate-500 mb-2">
              <span class="font-semibold text-slate-700">Or pick a sample crop leaf photo:</span>
              <span class="text-[11px] text-brand-600 font-bold">Hackathon Quick Tester</span>
            </div>
            <div class="grid grid-cols-4 gap-2">
              <button type="button" class="sample-img-btn p-1.5 rounded-xl border border-slate-200 hover:border-brand-500 bg-white flex flex-col items-center gap-1 text-[11px] font-bold text-slate-700 transition-all hover:scale-105" data-src="./public/assets/tomato.png" data-crop="Tomato">
                <img src="./public/assets/tomato.png" class="w-full h-12 rounded-lg object-cover">
                <span>Tomato</span>
              </button>
              <button type="button" class="sample-img-btn p-1.5 rounded-xl border border-slate-200 hover:border-brand-500 bg-white flex flex-col items-center gap-1 text-[11px] font-bold text-slate-700 transition-all hover:scale-105" data-src="./public/assets/rice.png" data-crop="Rice">
                <img src="./public/assets/rice.png" class="w-full h-12 rounded-lg object-cover">
                <span>Rice</span>
              </button>
              <button type="button" class="sample-img-btn p-1.5 rounded-xl border border-slate-200 hover:border-brand-500 bg-white flex flex-col items-center gap-1 text-[11px] font-bold text-slate-700 transition-all hover:scale-105" data-src="./public/assets/cotton.png" data-crop="Cotton">
                <img src="./public/assets/cotton.png" class="w-full h-12 rounded-lg object-cover">
                <span>Cotton</span>
              </button>
              <button type="button" class="sample-img-btn p-1.5 rounded-xl border border-slate-200 hover:border-brand-500 bg-white flex flex-col items-center gap-1 text-[11px] font-bold text-slate-700 transition-all hover:scale-105" data-src="./public/assets/chilli.png" data-crop="Chilli">
                <img src="./public/assets/chilli.png" class="w-full h-12 rounded-lg object-cover">
                <span>Chilli</span>
              </button>
            </div>
          </div>
        </div>

        <!-- SECTION 2: Fields & Form Metadata -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
          
          <!-- Crop Dropdown -->
          <div class="space-y-2">
            <label for="crop-select" class="block text-sm font-bold text-slate-800">
              Select Crop <span class="text-rose-500">*</span>
            </label>
            <div class="relative">
              <select id="crop-select" required class="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 font-semibold text-slate-800 text-sm appearance-none outline-none transition-all">
                ${cropList.map(c => `
                  <option value="${c}" ${c === currentCrop ? 'selected' : ''}>${c}</option>
                `).join('')}
              </select>
              <i data-lucide="chevron-down" class="w-4 h-4 text-slate-400 absolute right-4 top-4 pointer-events-none"></i>
            </div>
          </div>

          <!-- Location Field with GPS Detect Button -->
          <div class="space-y-2">
            <label for="location-input" class="block text-sm font-bold text-slate-800">
              Farmer Location <span class="text-rose-500">*</span>
            </label>
            <div class="relative flex items-center">
              <input type="text" id="location-input" required value="${activeLocation}" placeholder="e.g. Nashik, Maharashtra" class="w-full pl-10 pr-24 py-3 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 font-semibold text-slate-800 text-sm outline-none transition-all">
              <i data-lucide="map-pin" class="w-4 h-4 text-brand-600 absolute left-3.5 pointer-events-none"></i>
              
              <button type="button" id="detect-gps-btn" class="absolute right-2 px-2.5 py-1.5 bg-brand-100 hover:bg-brand-200 text-brand-800 font-bold text-xs rounded-lg transition-colors flex items-center gap-1">
                <i data-lucide="locate" class="w-3.5 h-3.5"></i>
                <span>Auto GPS</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Optional Description -->
        <div class="space-y-2">
          <label for="symptoms-input" class="block text-sm font-bold text-slate-800 flex items-center justify-between">
            <span>What symptoms are you noticing? <span class="text-xs font-normal text-slate-400">(Optional)</span></span>
          </label>
          <textarea id="symptoms-input" rows="3" placeholder="e.g. Dark spots on lower leaves with yellow halo, spots started after heavy rains..." class="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 font-medium text-slate-800 text-sm outline-none transition-all">${currentDesc}</textarea>
        </div>

        <!-- Submit CTA Button -->
        <div class="pt-4">
          <button type="submit" id="analyze-btn" class="w-full py-4 rounded-2xl bg-gradient-to-r from-brand-600 to-emerald-600 hover:from-brand-700 hover:to-emerald-700 text-white font-extrabold text-base shadow-lg shadow-brand-600/30 transition-all hover:scale-[1.01] active:scale-95 flex items-center justify-center gap-3">
            <i data-lucide="sparkles" class="w-5 h-5"></i>
            <span>Analyze Crop Health</span>
          </button>
        </div>
      </form>
    </div>
  `;
}

export function setupDiagnoseEvents(onSubmitDiagnosis, onDetectLocation) {
  const form = document.getElementById('diagnose-form');
  const dropzone = document.getElementById('upload-dropzone');
  const fileInput = document.getElementById('leaf-image-input');
  const emptyState = document.getElementById('dropzone-empty');
  const previewState = document.getElementById('dropzone-preview');
  const previewImg = document.getElementById('preview-img-element');
  const changeBtn = document.getElementById('change-image-btn');
  const removeBtn = document.getElementById('remove-image-btn');
  const cameraBtn = document.getElementById('camera-trigger-btn');
  const gpsBtn = document.getElementById('detect-gps-btn');
  const locationInput = document.getElementById('location-input');
  const cropSelect = document.getElementById('crop-select');

  let currentBase64 = previewImg?.getAttribute('src') || '';

  // Trigger file input
  if (dropzone && fileInput) {
    dropzone.addEventListener('click', (e) => {
      if (e.target.closest('#change-image-btn') || e.target.closest('#remove-image-btn') || e.target.closest('#camera-trigger-btn')) return;
      fileInput.click();
    });

    fileInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (file) handleFileSelected(file);
    });

    // Drag & Drop
    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('border-brand-500', 'bg-brand-50/40');
    });

    dropzone.addEventListener('dragleave', () => {
      dropzone.classList.remove('border-brand-500', 'bg-brand-50/40');
    });

    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('border-brand-500', 'bg-brand-50/40');
      const file = e.dataTransfer?.files?.[0];
      if (file) handleFileSelected(file);
    });
  }

  function handleFileSelected(file) {
    if (!file.type.startsWith('image/')) {
      alert('Please upload a valid image file (JPG, PNG, WEBP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      currentBase64 = event.target.result;
      if (previewImg) previewImg.src = currentBase64;
      if (emptyState) emptyState.classList.add('hidden');
      if (previewState) previewState.classList.remove('hidden');
    };
    reader.readAsDataURL(file);
  }

  // Sample image quick buttons
  document.querySelectorAll('.sample-img-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const src = btn.getAttribute('data-src');
      const crop = btn.getAttribute('data-crop');
      currentBase64 = src;
      if (previewImg) previewImg.src = src;
      if (emptyState) emptyState.classList.add('hidden');
      if (previewState) previewState.classList.remove('hidden');
      if (cropSelect) cropSelect.value = crop;
    });
  });

  if (removeBtn) {
    removeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      currentBase64 = '';
      if (previewImg) previewImg.src = '';
      if (emptyState) emptyState.classList.remove('hidden');
      if (previewState) previewState.classList.add('hidden');
    });
  }

  if (changeBtn) {
    changeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (fileInput) fileInput.click();
    });
  }

  if (cameraBtn) {
    cameraBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (fileInput) fileInput.click();
    });
  }

  // Auto GPS button
  if (gpsBtn) {
    gpsBtn.addEventListener('click', () => {
      gpsBtn.disabled = true;
      gpsBtn.innerHTML = `<i data-lucide="loader-2" class="w-3.5 h-3.5 animate-spin"></i><span>Locating...</span>`;
      if (window.lucide) window.lucide.createIcons();

      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(async (pos) => {
          const lat = pos.coords.latitude;
          const lon = pos.coords.longitude;
          const locName = await weatherService.reverseGeocode(lat, lon);
          if (locationInput) locationInput.value = locName;
          gpsBtn.disabled = false;
          gpsBtn.innerHTML = `<i data-lucide="check" class="w-3.5 h-3.5"></i><span>Found!</span>`;
          if (window.lucide) window.lucide.createIcons();
          if (onDetectLocation) onDetectLocation(locName, lat, lon);
        }, (err) => {
          alert('Could not access current GPS location. Please type your location manually.');
          gpsBtn.disabled = false;
          gpsBtn.innerHTML = `<i data-lucide="locate" class="w-3.5 h-3.5"></i><span>Auto GPS</span>`;
          if (window.lucide) window.lucide.createIcons();
        });
      }
    });
  }

  // Form submit
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const crop = document.getElementById('crop-select').value;
      const location = document.getElementById('location-input').value;
      const symptomsDescription = document.getElementById('symptoms-input').value;

      if (!currentBase64) {
        alert('Please upload or select a leaf photo first.');
        return;
      }

      onSubmitDiagnosis({
        imageBase64: currentBase64,
        crop,
        location,
        symptomsDescription
      });
    });
  }
}
