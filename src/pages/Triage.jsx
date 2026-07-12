import React, { useState, useEffect, useRef } from 'react';
import { getTriageResult } from '../lib/triageEngine';
import { AlertCircle, CheckCircle, Clock } from 'lucide-react';

export default function Triage() {
  const [symptoms, setSymptoms] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(null);
  const [result, setResult] = useState(null);

  // Web worker reference
  const worker = useRef(null);

  useEffect(() => {
    // Initialize Web Worker for AI
    worker.current = new Worker(new URL('../lib/worker.js', import.meta.url), {
      type: 'module'
    });

    worker.current.addEventListener('message', (e) => {
      const message = e.data;
      
      switch (message.status) {
        case 'initiate':
          setProgress({ status: 'Initiating AI Engine...', percent: 0 });
          break;
        case 'progress':
          setProgress({ status: `Loading AI Model (${message.file})...`, percent: Math.round((message.loaded / message.total) * 100) });
          break;
        case 'done':
          setProgress({ status: 'AI Model Ready.', percent: 100 });
          break;
        case 'ready':
          setProgress(null);
          break;
        case 'complete':
          // Process the classification output through the rule engine
          const classification = message.output;
          const triageResult = getTriageResult(classification);
          setResult({ ...triageResult, classification });
          setIsProcessing(false);
          setProgress(null);
          break;
        default:
          break;
      }
    });

    return () => {
      worker.current.terminate();
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!symptoms.trim()) return;
    
    setIsProcessing(true);
    setResult(null);
    setProgress({ status: 'Analyzing symptoms...', percent: 100 }); // fake progress if model already loaded
    
    // Send natural language to the worker
    worker.current.postMessage({
      text: symptoms,
      labels: [
        "chest pain or heart attack",
        "breathing difficulty or asthma",
        "fever or infection",
        "stomach ache or nausea",
        "headache or migraine",
        "muscle pain or fatigue",
        "minor cut or scrape"
      ]
    });
  };

  const getTierColor = (tier) => {
    switch (tier) {
      case 3: return 'bg-red-50 border-red-200 text-red-900';
      case 2: return 'bg-amber-50 border-amber-200 text-amber-900';
      default: return 'bg-emerald-50 border-emerald-200 text-emerald-900';
    }
  };

  const getTierIcon = (tier) => {
    switch (tier) {
      case 3: return <AlertCircle className="text-red-500" size={28} />;
      case 2: return <Clock className="text-amber-500" size={28} />;
      default: return <CheckCircle className="text-emerald-500" size={28} />;
    }
  };

  return (
    <div className="p-6 h-full flex flex-col">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Symptom Triage</h1>
        <p className="text-gray-500 text-sm mt-1">Describe your symptoms naturally. Our on-device AI will recommend the next steps.</p>
      </header>

      <div className="flex-1 overflow-y-auto pb-4">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <textarea
              className="w-full border border-gray-300 rounded-3xl p-5 min-h-[140px] focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none shadow-inner"
              placeholder="E.g., I have a crushing pain in my chest and my left arm feels numb..."
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              disabled={isProcessing}
            />
          </div>

          <button
            type="submit"
            disabled={isProcessing || !symptoms.trim()}
            className="w-full bg-blue-600 text-white font-semibold py-4 rounded-2xl shadow-md hover:bg-blue-700 transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2"
          >
            {isProcessing ? (
              <>
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                Processing Locally...
              </>
            ) : 'Analyze Symptoms'}
          </button>
        </form>

        {/* Loading Progress */}
        {progress && (
          <div className="mt-6 bg-blue-50 rounded-2xl p-4 border border-blue-100 shadow-sm transition-all">
            <div className="flex justify-between text-xs text-blue-800 mb-2 font-semibold uppercase tracking-wider">
              <span>{progress.status}</span>
              {progress.percent !== null && <span>{progress.percent}%</span>}
            </div>
            {progress.percent !== null && (
              <div className="w-full bg-blue-200 rounded-full h-1.5 mb-2 overflow-hidden">
                <div 
                  className="bg-blue-600 h-1.5 rounded-full transition-all duration-300" 
                  style={{ width: `${progress.percent}%` }}
                ></div>
              </div>
            )}
            <p className="text-[10px] text-blue-600 font-medium">Privacy guaranteed: Data never leaves your device.</p>
          </div>
        )}

        {/* Results */}
        {result && (
          <div className={`mt-8 p-6 rounded-3xl border shadow-sm ${getTierColor(result.tier)} transition-all animate-in fade-in slide-in-from-bottom-4 duration-500`}>
            <div className="flex items-center gap-3 mb-5">
              {getTierIcon(result.tier)}
              <h2 className="text-xl font-bold tracking-tight">Tier {result.tier} Recommendation</h2>
            </div>
            
            <div className="bg-white/60 rounded-2xl p-4 mb-5 backdrop-blur-sm border border-white/40 shadow-inner">
              <p className="font-semibold text-lg leading-snug">{result.recommendation}</p>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-wider opacity-60 mb-1">Rationale</h4>
                <p className="text-sm font-medium leading-relaxed">{result.rationale}</p>
              </div>

              {result.redFlags.length > 0 && (
                <div className="bg-red-100/50 p-3 rounded-xl border border-red-200/50">
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-red-700 mb-1">🚨 Detected Red Flags</h4>
                  <ul className="list-disc pl-5 text-sm font-semibold text-red-800">
                    {result.redFlags.map((flag, idx) => (
                      <li key={idx} className="mt-1">{flag}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pt-4 mt-2 border-t border-black/5 flex items-center justify-between text-xs opacity-60 font-bold tracking-wide">
                <span>AI CONFIDENCE: {result.confidence}%</span>
                <span>ON-DEVICE</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
