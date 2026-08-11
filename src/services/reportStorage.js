// LocalStorage Manager for My Crop Reports

import { DEMO_CASES } from '../data/demoCases.js';

const STORAGE_KEY = 'agriguard_crop_reports_v1';

export const reportStorage = {
  // Get all saved reports
  getAllReports() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) {
        // Initialize with default demo cases as initial reports
        const initialReports = DEMO_CASES.map((d, index) => ({
          id: `report-seed-${index + 1}`,
          date: new Date(Date.now() - (index + 1) * 86400000).toLocaleDateString([], { year: 'numeric', month: 'short', day: 'numeric' }),
          rawDate: new Date(Date.now() - (index + 1) * 86400000).toISOString(),
          crop: d.crop,
          location: d.location,
          uploadedImage: d.image,
          diagnosis: d.diagnosis.diagnosis,
          confidence: d.diagnosis.confidence,
          severity: d.diagnosis.severity,
          symptoms: d.diagnosis.symptoms,
          recommendedActions: d.diagnosis.recommendedActions,
          warning: d.diagnosis.warning,
          weatherRecommendation: {
            recommendedTime: index === 0 ? 'Tomorrow morning' : 'Next dry window',
            reason: 'Suitable weather conditions recorded.'
          }
        }));
        localStorage.setItem(STORAGE_KEY, JSON.stringify(initialReports));
        return initialReports;
      }
      return JSON.parse(data);
    } catch (e) {
      console.error('Failed to read reports from storage', e);
      return [];
    }
  },

  // Save new report
  saveReport(reportData) {
    try {
      const reports = this.getAllReports();
      const newReport = {
        id: `report-${Date.now()}`,
        date: new Date().toLocaleDateString([], { year: 'numeric', month: 'short', day: 'numeric' }),
        rawDate: new Date().toISOString(),
        ...reportData
      };
      
      // Unshift to place newest at top
      reports.unshift(newReport);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
      return newReport;
    } catch (e) {
      console.error('Failed to save report', e);
      return null;
    }
  },

  // Delete report by ID
  deleteReport(id) {
    try {
      const reports = this.getAllReports().filter(r => r.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
      return true;
    } catch (e) {
      console.error('Failed to delete report', e);
      return false;
    }
  },

  // Clear all reports
  clearAll() {
    localStorage.removeItem(STORAGE_KEY);
  }
};
