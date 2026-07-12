import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Stethoscope, Activity, FileText } from 'lucide-react';

export default function Navigation() {
  const navItems = [
    { to: "/", icon: <Home size={24} />, label: "Home" },
    { to: "/triage", icon: <Stethoscope size={24} />, label: "Triage" },
    { to: "/tracker", icon: <Activity size={24} />, label: "Tracker" },
    { to: "/summary", icon: <FileText size={24} />, label: "Summary" },
  ];

  return (
    <nav className="absolute bottom-0 w-full bg-white border-t border-gray-200 px-6 py-3 flex justify-between items-center z-50 rounded-b-3xl">
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            `flex flex-col items-center p-2 rounded-xl transition-all duration-300 ${
              isActive ? 'text-blue-600 bg-blue-50' : 'text-gray-400 hover:text-gray-600'
            }`
          }
        >
          {item.icon}
          <span className="text-xs font-medium mt-1">{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
