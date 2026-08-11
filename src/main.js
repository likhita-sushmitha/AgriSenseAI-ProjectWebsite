// AgriGuard AI Main Entrypoint

import { CONFIG } from './config.js';
import { Router } from './router.js';
import { weatherService } from './services/weatherService.js';
import { aiDiagnosisService } from './services/aiDiagnosisService.js';
import { actionTimingEngine } from './services/actionTimingEngine.js';
import { reportStorage } from './services/reportStorage.js';

import { createNavbar, setupNavbarEvents } from './components/Navbar.js';
import { createFooter } from './components/Footer.js';
import { createStepLoaderModal, animateStepLoader } from './components/StepLoaderModal.js';
import { createDemoModal, setupDemoModalEvents } from './components/DemoModal.js';

import { createDashboardPage, setupDashboardEvents } from './pages/DashboardPage.js';
import { createDiagnosePage, setupDiagnoseEvents } from './pages/DiagnosePage.js';
import { createResultsPage, setupResultsEvents } from './pages/ResultsPage.js';
import { createWeatherPage, setupWeatherEvents } from './pages/WeatherPage.js';
import { createHistoryPage, setupHistoryEvents } from './pages/HistoryPage.js';
import { createAboutPage } from './pages/AboutPage.js';

// Application State
const state = {
  currentRoute: '/',
  locationName: CONFIG.DEFAULT_LOCATION.name,
  lat: CONFIG.DEFAULT_LOCATION.latitude,
  lon: CONFIG.DEFAULT_LOCATION.longitude,
  weatherData: null,
  diagnosisResult: null,
  actionTimingData: null,
  prefilledDiagnoseData: null
};

// Main App Container
const appElement = document.getElementById('app');

// Initialize Application
async function initApp() {
  // 1. Fetch initial weather data
  await loadWeatherData(state.lat, state.lon);

  // 2. Initialize Router
  const router = new Router({}, (route) => {
    state.currentRoute = route;
    renderApp();
  });

  state.router = router;
  renderApp();
}

// Load Weather Data
async function loadWeatherData(lat, lon, customName = null) {
  state.lat = lat;
  state.lon = lon;
  
  if (customName) {
    state.locationName = customName;
  } else {
    state.locationName = await weatherService.reverseGeocode(lat, lon);
  }

  state.weatherData = await weatherService.getWeather(lat, lon);
  state.weatherData.locationName = state.locationName;
  
  // Re-evaluate action timing if diagnosis exists
  if (state.weatherData?.hourly) {
    state.actionTimingData = actionTimingEngine.evaluateFeasibility(state.weatherData.hourly);
  }
}

// Render Master UI
function renderApp() {
  const reports = reportStorage.getAllReports();

  let pageContent = '';

  switch (state.currentRoute) {
    case '/':
      pageContent = createDashboardPage(state.weatherData, reports, openDemoModal);
      break;

    case '/diagnose':
      pageContent = createDiagnosePage(state.locationName, state.prefilledDiagnoseData);
      break;

    case '/results':
      pageContent = createResultsPage(state.diagnosisResult, state.actionTimingData, () => {
        // Save success callback
      });
      break;

    case '/weather':
      pageContent = createWeatherPage(state.weatherData, state.locationName);
      break;

    case '/history':
      pageContent = createHistoryPage();
      break;

    case '/about':
      pageContent = createAboutPage();
      break;

    default:
      pageContent = createDashboardPage(state.weatherData, reports, openDemoModal);
  }

  // Combine Layout
  appElement.innerHTML = `
    ${createNavbar(state.currentRoute, navigateTo, state.locationName, openDemoModal)}
    
    <main class="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
      ${pageContent}
    </main>

    ${createFooter()}
    ${createStepLoaderModal()}
    ${createDemoModal()}
  `;

  // Create Lucide Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Setup Event Listeners per view
  setupNavbarEvents(openDemoModal, navigateTo);
  setupDemoModalEvents(handleSelectDemoCase);

  if (state.currentRoute === '/') {
    setupDashboardEvents(openDemoModal, handleSelectDemoCase);
  } else if (state.currentRoute === '/diagnose') {
    setupDiagnoseEvents(handleDiagnosisSubmit, handleLocationDetect);
  } else if (state.currentRoute === '/results') {
    setupResultsEvents(state.diagnosisResult, state.actionTimingData);
  } else if (state.currentRoute === '/weather') {
    setupWeatherEvents(handleWeatherLocationSearch);
  } else if (state.currentRoute === '/history') {
    setupHistoryEvents(handleSelectHistoryReport);
  }
}

// Navigation Helper
function navigateTo(path) {
  window.location.hash = path;
}

// Open Demo Modal
function openDemoModal() {
  const modal = document.getElementById('demo-modal');
  if (modal) modal.classList.remove('hidden');
}

// Handle Location Detect in Diagnose
async function handleLocationDetect(locationName, lat, lon) {
  await loadWeatherData(lat, lon, locationName);
  renderApp();
}

// Handle Weather Location Search in Weather Page
async function handleWeatherLocationSearch(name, lat, lon) {
  await loadWeatherData(lat, lon, name);
  renderApp();
}

// Handle Diagnosis Submit from Form
async function handleDiagnosisSubmit(formData) {
  // 1. Show Step Loader Modal
  animateStepLoader(async () => {
    // 2. Perform AI Diagnosis
    const result = await aiDiagnosisService.analyzeCrop(formData);

    // 3. Compute Action Timing based on Weather
    const actionTiming = actionTimingEngine.evaluateFeasibility(state.weatherData?.hourly || []);

    state.diagnosisResult = result;
    state.actionTimingData = actionTiming;

    // 4. Navigate to Results Page
    navigateTo('/results');
  });
}

// Handle Select Demo Case
async function handleSelectDemoCase(demoId) {
  animateStepLoader(async () => {
    const result = await aiDiagnosisService.analyzeCrop({ demoCaseId: demoId });
    const actionTiming = actionTimingEngine.evaluateFeasibility(state.weatherData?.hourly || []);

    state.diagnosisResult = result;
    state.actionTimingData = actionTiming;

    navigateTo('/results');
  });
}

// Handle Select Report from History
function handleSelectHistoryReport(report) {
  state.diagnosisResult = {
    crop: report.crop,
    diagnosis: report.diagnosis,
    confidence: report.confidence,
    severity: report.severity,
    symptoms: report.symptoms,
    recommendedActions: report.recommendedActions,
    warning: report.warning,
    uploadedImage: report.uploadedImage,
    location: report.location
  };

  state.actionTimingData = actionTimingEngine.evaluateFeasibility(state.weatherData?.hourly || []);
  navigateTo('/results');
}

// Start App when DOM ready
document.addEventListener('DOMContentLoaded', initApp);
