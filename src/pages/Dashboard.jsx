import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Stethoscope, Activity, ArrowRight } from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="p-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Health Companion</h1>
        <p className="text-gray-500 mt-2">Welcome back. How are you feeling today?</p>
      </header>
      
      <div className="grid gap-4">
        <button 
          onClick={() => navigate('/triage')}
          className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow text-left"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600">
              <Stethoscope size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 text-lg">Symptom Checker</h3>
              <p className="text-sm text-gray-500 mt-0.5">Not feeling well? Check symptoms.</p>
            </div>
          </div>
          <ArrowRight className="text-gray-300" />
        </button>
        
        <button 
          onClick={() => navigate('/tracker')}
          className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow text-left"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600">
              <Activity size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 text-lg">Log Daily Metrics</h3>
              <p className="text-sm text-gray-500 mt-0.5">Track your diabetes indicators.</p>
            </div>
          </div>
          <ArrowRight className="text-gray-300" />
        </button>
      </div>

      <div className="mt-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-6 text-white shadow-lg">
        <h3 className="font-bold text-xl mb-2">Privacy First</h3>
        <p className="text-white/80 text-sm leading-relaxed">
          Your health data stays entirely on your device. We use in-browser AI to understand your symptoms without sending them to the cloud.
        </p>
      </div>
    </div>
  );
}
