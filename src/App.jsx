import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Dashboard from './pages/Dashboard';
import Triage from './pages/Triage';
import Tracker from './pages/Tracker';
import Summary from './pages/Summary';

function App() {
  return (
    <Router>
      <div className="flex flex-col h-screen bg-gray-50 max-w-md mx-auto shadow-2xl relative overflow-hidden sm:border-x sm:border-gray-200">
        <main className="flex-1 overflow-y-auto pb-20">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/triage" element={<Triage />} />
            <Route path="/tracker" element={<Tracker />} />
            <Route path="/summary" element={<Summary />} />
          </Routes>
        </main>
        <Navigation />
      </div>
    </Router>
  );
}

export default App;
