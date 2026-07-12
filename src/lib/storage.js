import localforage from 'localforage';

localforage.config({
  name: 'HealthCompanion',
  storeName: 'metrics'
});

export async function saveMetric(metricData) {
  // metricData: { id: number, date: string, bloodSugar: number, bloodPressure: string, weight: number, notes: string }
  const existing = await getMetrics() || [];
  existing.unshift(metricData); // Add latest to the top
  await localforage.setItem('diabetes_metrics', existing);
  return existing;
}

export async function getMetrics() {
  return await localforage.getItem('diabetes_metrics') || [];
}

export function detectTrends(metrics) {
  if (!metrics || metrics.length < 3) return null;
  
  // Analyze the most recent 3 entries
  const recent = metrics.slice(0, 3);
  const consecutiveHigh = recent.every(m => m.bloodSugar > 180);
  const consecutiveLow = recent.every(m => m.bloodSugar < 70);

  if (consecutiveHigh) {
    return {
      type: 'warning',
      message: 'High blood sugar alert',
      nudge: 'Your readings have been >180 mg/dL for 3 consecutive logs. Consider drinking more water, adjusting your diet, and consulting your doctor if it persists.'
    };
  }
  
  if (consecutiveLow) {
    return {
      type: 'danger',
      message: 'Critically low blood sugar',
      nudge: 'Your readings have been <70 mg/dL for 3 consecutive logs. Please ensure you are not skipping meals and check your medication dosage with your doctor immediately.'
    };
  }

  return {
    type: 'success',
    message: 'Readings are stable',
    nudge: 'Great job maintaining your routine! Keep up the good work.'
  };
}
