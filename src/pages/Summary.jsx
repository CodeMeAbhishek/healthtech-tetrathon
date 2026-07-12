import React, { useState, useEffect, useRef } from 'react';
import { getMetrics } from '../lib/storage';
import { FileDown, MapPin, Phone } from 'lucide-react';
import html2pdf from 'html2pdf.js';

export default function Summary() {
  const [metrics, setMetrics] = useState([]);
  const reportRef = useRef();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const data = await getMetrics();
    // Limit to the most recent 7 entries for the weekly summary
    setMetrics(data.slice(0, 7));
  };

  const handleDownload = () => {
    const element = reportRef.current;
    const opt = {
      margin:       0.5,
      filename:     'patient-weekly-summary.pdf',
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2 },
      jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save();
  };

  const mockedDirectory = [
    { name: "City General Hospital", distance: "2.5 km", phone: "555-0101", type: "Emergency (Tier 3)" },
    { name: "Downtown Clinic", distance: "4.0 km", phone: "555-0102", type: "Urgent Care (Tier 2)" },
    { name: "Community Pharmacy", distance: "0.8 km", phone: "555-0103", type: "Pharmacy" }
  ];

  return (
    <div className="p-6 h-full flex flex-col">
      <header className="mb-6 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Clinician Summary</h1>
          <p className="text-gray-500 text-sm mt-1 font-medium">Generate reports & find local care.</p>
        </div>
        <button 
          onClick={handleDownload}
          disabled={metrics.length === 0}
          className="bg-blue-600 text-white p-3 rounded-2xl flex items-center justify-center hover:bg-blue-700 transition disabled:opacity-50 shadow-md active:scale-95"
        >
          <FileDown size={24} />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto pb-6 space-y-8">
        
        {/* The Report (Visible on screen, and used for PDF export) */}
        <div 
          ref={reportRef} 
          className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm"
        >
          <div className="border-b pb-4 mb-5">
            <h2 className="text-xl font-black text-gray-900 tracking-tight">Patient Weekly Report</h2>
            <p className="text-sm text-gray-500 font-bold mt-1 uppercase tracking-wider">Generated: {new Date().toLocaleDateString()}</p>
          </div>
          
          <h3 className="font-bold text-gray-800 mb-4">Recent Diabetes Metrics</h3>
          {metrics.length === 0 ? (
             <p className="text-sm text-gray-500 italic font-medium">No metrics recorded yet.</p>
          ) : (
            <div className="overflow-hidden rounded-xl border border-gray-100">
              <table className="w-full text-left border-collapse">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="py-3 px-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Date</th>
                    <th className="py-3 px-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Sugar</th>
                    <th className="py-3 px-4 text-xs font-bold text-gray-500 uppercase tracking-wider">BP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {metrics.map(log => (
                    <tr key={log.id} className="bg-white">
                      <td className="py-3 px-4 text-sm font-semibold text-gray-700">{new Date(log.date).toLocaleDateString(undefined, {month: 'short', day: 'numeric'})}</td>
                      <td className={`py-3 px-4 text-sm font-bold ${log.bloodSugar > 180 || log.bloodSugar < 70 ? 'text-red-600' : 'text-emerald-600'}`}>{log.bloodSugar}</td>
                      <td className="py-3 px-4 text-sm font-medium text-gray-600">{log.bloodPressure}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          
          <div className="mt-6 p-4 bg-blue-50 rounded-2xl border border-blue-100">
             <h4 className="text-[10px] font-black text-blue-800 uppercase mb-1.5 tracking-wider">Privacy & AI Insights Note</h4>
             <p className="text-xs text-blue-900/80 font-medium leading-relaxed">This report is generated locally on the patient's device preserving full data privacy. Metrics highlight physiological trends without compromising PII.</p>
          </div>
        </div>

        {/* Mocked Directory */}
        <div>
          <h2 className="text-lg font-bold text-gray-900 mb-4 ml-1">Local Care Directory</h2>
          <div className="space-y-3">
            {mockedDirectory.map((facility, i) => (
              <div key={i} className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between hover:shadow-md transition-all">
                <div>
                  <h4 className="font-bold text-gray-900 text-base">{facility.name}</h4>
                  <div className="flex gap-4 text-xs text-gray-500 font-semibold mt-2">
                     <span className="flex items-center gap-1.5"><MapPin size={14} className="text-gray-400" /> {facility.distance}</span>
                     <span className="flex items-center gap-1.5 text-blue-600"><Phone size={14} /> {facility.phone}</span>
                  </div>
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider bg-gray-50 text-gray-600 px-3 py-1.5 rounded-xl border border-gray-100 shrink-0">
                  {facility.type.split(' ')[0]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
