import React, { useState, useEffect } from 'react';
import { saveMetric, getMetrics, detectTrends } from '../lib/storage';
import { Activity, Plus, TrendingUp, AlertTriangle, Droplet } from 'lucide-react';

export default function Tracker() {
  const [metrics, setMetrics] = useState([]);
  const [trend, setTrend] = useState(null);
  const [showForm, setShowForm] = useState(false);
  
  const [formData, setFormData] = useState({
    bloodSugar: '',
    systolicBP: '',
    diastolicBP: '',
    weight: '',
    notes: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const data = await getMetrics();
    setMetrics(data);
    setTrend(detectTrends(data));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newEntry = {
      id: Date.now(),
      date: new Date().toISOString(),
      bloodSugar: Number(formData.bloodSugar),
      bloodPressure: `${formData.systolicBP}/${formData.diastolicBP}`,
      weight: Number(formData.weight),
      notes: formData.notes
    };
    
    await saveMetric(newEntry);
    setShowForm(false);
    setFormData({ bloodSugar: '', systolicBP: '', diastolicBP: '', weight: '', notes: '' });
    loadData();
  };

  return (
    <div className="p-6 h-full flex flex-col">
      <header className="mb-6 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Diabetes Tracker</h1>
          <p className="text-gray-500 text-sm mt-1">Log and monitor your daily metrics.</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className={`p-3 rounded-2xl flex items-center justify-center transition-all ${showForm ? 'bg-gray-100 text-gray-600 rotate-45' : 'bg-blue-100 text-blue-600 hover:bg-blue-200 shadow-sm'}`}
        >
          <Plus size={24} />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto pb-4 space-y-6">
        {showForm && (
          <form onSubmit={handleSubmit} className="bg-white p-6 rounded-3xl border shadow-sm animate-in fade-in slide-in-from-top-4 duration-300">
            <h3 className="font-bold text-gray-800 mb-5 text-lg">New Entry</h3>
            
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">Blood Sugar (mg/dL)</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Droplet size={18} className="text-red-400" />
                  </div>
                  <input type="number" required className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all font-medium text-gray-900" placeholder="e.g. 120" value={formData.bloodSugar} onChange={e => setFormData({...formData, bloodSugar: e.target.value})} />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">Systolic BP</label>
                  <input type="number" required className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-3 outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium text-gray-900 text-center" placeholder="120" value={formData.systolicBP} onChange={e => setFormData({...formData, systolicBP: e.target.value})} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">Diastolic BP</label>
                  <input type="number" required className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-3 outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium text-gray-900 text-center" placeholder="80" value={formData.diastolicBP} onChange={e => setFormData({...formData, diastolicBP: e.target.value})} />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">Weight (kg)</label>
                <input type="number" className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-3 outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium text-gray-900" placeholder="e.g. 70" value={formData.weight} onChange={e => setFormData({...formData, weight: e.target.value})} />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">Notes (Optional)</label>
                <textarea className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-3 outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium text-gray-900 resize-none h-24" placeholder="How are you feeling today?" value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} />
              </div>
            </div>

            <button type="submit" className="w-full bg-blue-600 text-white font-semibold py-4 rounded-2xl mt-6 shadow-md hover:bg-blue-700 transition-all active:scale-[0.98]">Save Metrics</button>
          </form>
        )}

        {/* Contextual Nudge / Trend Alert */}
        {trend && !showForm && (
          <div className={`p-5 rounded-3xl border shadow-sm ${trend.type === 'danger' ? 'bg-red-50 border-red-200 text-red-900' : trend.type === 'warning' ? 'bg-amber-50 border-amber-200 text-amber-900' : 'bg-emerald-50 border-emerald-200 text-emerald-900'}`}>
            <div className="flex gap-4">
              <div className="shrink-0 mt-1">
                {trend.type === 'success' ? <TrendingUp size={24} className="text-emerald-500" /> : <AlertTriangle size={24} className={trend.type === 'danger' ? 'text-red-500' : 'text-amber-500'} />}
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1 leading-tight">{trend.message}</h3>
                <p className="text-sm font-medium opacity-80 leading-relaxed">{trend.nudge}</p>
              </div>
            </div>
          </div>
        )}

        {/* History List */}
        {!showForm && metrics.length > 0 && (
          <div className="space-y-4">
            <h3 className="font-bold text-gray-800 text-lg ml-1">Recent Logs</h3>
            {metrics.map(log => (
              <div key={log.id} className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-gray-400 font-bold mb-1">
                    {new Date(log.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute:'2-digit' })}
                  </div>
                  <div className="flex items-end gap-1.5 mb-1">
                    <span className="font-black text-2xl text-gray-900 leading-none">{log.bloodSugar}</span>
                    <span className="text-xs font-bold text-gray-400 mb-0.5">mg/dL</span>
                  </div>
                  <div className="text-xs text-gray-500 font-medium flex gap-3 mt-2 bg-gray-50 inline-block px-2 py-1 rounded-lg border">
                    <span>BP: {log.bloodPressure}</span>
                    {log.weight && <span className="border-l pl-3">Wt: {log.weight}kg</span>}
                  </div>
                </div>
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${log.bloodSugar > 180 || log.bloodSugar < 70 ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-600'}`}>
                  <Activity size={24} />
                </div>
              </div>
            ))}
          </div>
        )}

        {!showForm && metrics.length === 0 && (
          <div className="text-center p-12 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
              <Activity className="text-gray-400" size={32} />
            </div>
            <h3 className="text-gray-800 font-bold text-lg mb-1">No metrics logged yet</h3>
            <p className="text-gray-500 text-sm font-medium mb-4 text-center">Start tracking your daily metrics to receive AI-powered insights.</p>
            <button onClick={() => setShowForm(true)} className="text-blue-600 font-bold text-sm bg-blue-50 px-4 py-2 rounded-xl hover:bg-blue-100 transition-colors">Add your first entry</button>
          </div>
        )}
      </div>
    </div>
  );
}
