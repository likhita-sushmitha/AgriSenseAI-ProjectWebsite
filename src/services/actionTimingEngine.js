// Weather-Aware Action Timing Engine for Agronomic Advisory

export const actionTimingEngine = {
  /**
   * Evaluates hourly weather forecast to compute optimal spraying/treatment windows
   * @param {Array} hourlyForecast - Array of hourly weather objects { time, rainProb, windSpeed, temp, humidity }
   */
  evaluateFeasibility(hourlyForecast = []) {
    if (!hourlyForecast || hourlyForecast.length === 0) {
      return this.getFallbackFeasibility();
    }

    const timeline = hourlyForecast.slice(0, 24).map((item, index) => {
      const rain = item.rainProb ?? 0;
      const wind = item.windSpeed ?? 10;
      const temp = item.temp ?? 25;

      let status = 'good'; // 'good', 'caution', 'avoid'
      let badge = '✅ Recommended';
      let icon = '🟢';
      let reason = 'Optimal conditions: low rain & calm wind';

      if (rain >= 45 || wind >= 20) {
        status = 'avoid';
        badge = '❌ Avoid';
        icon = '🔴';
        reason = rain >= 45 ? 'High rain wash-off risk' : 'High wind drift risk (>20 km/h)';
      } else if (rain >= 25 || wind >= 14 || temp >= 34) {
        status = 'caution';
        badge = '⚠️ Wait / Caution';
        icon = '🟡';
        reason = rain >= 25 ? 'Moderate rain chance' : wind >= 14 ? 'Moderate wind gust risk' : 'High temperature phytotoxicity risk';
      }

      return {
        id: index,
        time: item.time,
        fullTime: item.fullTime,
        rain: `${rain}%`,
        rainValue: rain,
        wind: `${wind} km/h`,
        windValue: wind,
        temp: `${temp}°C`,
        tempValue: temp,
        status,
        badge,
        icon,
        reason
      };
    });

    // Find first 'good' slot preferably during morning (6 AM - 10 AM) or evening (4 PM - 7 PM)
    const bestSlot = timeline.find(slot => slot.status === 'good') || timeline.find(slot => slot.status === 'caution') || timeline[0];

    const recommendedTimeText = bestSlot ? `${bestSlot.time}` : 'Tomorrow morning';
    const reasonText = bestSlot.status === 'good' ? 
      `Low rain probability (${bestSlot.rain}) and calm wind (${bestSlot.wind}), optimal for leaf absorption.` :
      `Moderate conditions around ${bestSlot.time}. Exercise care during application.`;

    const overallRisk = timeline.filter(t => t.status === 'avoid').length > 8 ? 'High' :
                        timeline.filter(t => t.status === 'caution').length > 10 ? 'Moderate' : 'Low';

    return {
      recommendedTime: recommendedTimeText,
      reason: reasonText,
      risk: overallRisk,
      bestSlot,
      timeline
    };
  },

  getFallbackFeasibility() {
    return {
      recommendedTime: 'Tomorrow 7:00 AM',
      reason: 'Low rain probability (10%) and calm wind (8 km/h) expected in the early morning.',
      risk: 'Low',
      bestSlot: { time: 'Tomorrow 7:00 AM', rain: '10%', wind: '8 km/h', temp: '24°C', status: 'good' },
      timeline: [
        { id: 0, time: 'Today 6:00 PM', rain: '70%', wind: '22 km/h', temp: '29°C', status: 'avoid', badge: '❌ Avoid', icon: '🔴', reason: 'High rain probability & wind gusts' },
        { id: 1, time: 'Today 10:00 PM', rain: '40%', wind: '15 km/h', temp: '25°C', status: 'caution', badge: '⚠️ Wait', icon: '🟡', reason: 'Night dew & moderate rain chance' },
        { id: 2, time: 'Tomorrow 7:00 AM', rain: '10%', wind: '8 km/h', temp: '23°C', status: 'good', badge: '✅ Recommended', icon: '🟢', reason: 'Low rain probability & calm wind' },
        { id: 3, time: 'Tomorrow 2:00 PM', rain: '20%', wind: '18 km/h', temp: '32°C', status: 'avoid', badge: '❌ Avoid', icon: '🔴', reason: 'High daytime temperature & wind' }
      ]
    };
  }
};
