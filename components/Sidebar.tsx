"use client";

import { useState } from "react";
import { BarChart3, Settings, MessageCircle, Truck, PieChart, TrendingUp } from "lucide-react";
import CompanyLogo from "./CompanyLogo";

interface SidebarProps {
  onSelectDashboard: (id: string) => void;
  selectedId: string;
}

// GENERIC DASHBOARD LIST
// Sales Engineers: Replace these IDs with the actual Dashboard UUIDs from your demo instance.
// You can find the UUID in the URL of the dashboard: /dashboard/<UUID>
const DASHBOARDS = [
  { id: "REPLACE_WITH_UUID_1", name: "Executive Overview", icon: TrendingUp },
  { id: "REPLACE_WITH_UUID_2", name: "Sales Performance", icon: BarChart3 },
  { id: "REPLACE_WITH_UUID_3", name: "Inventory Health", icon: Truck },
  { id: "ask-omni", name: "Ask Data (AI)", icon: MessageCircle }, // Special ID handled in route.ts
];

export default function Sidebar({ onSelectDashboard, selectedId }: SidebarProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <aside
      className={`bg-white border-r border-gray-200 h-screen flex flex-col shadow-sm transition-all duration-300 ease-in-out z-20 ${
        isHovered ? "w-64" : "w-20"
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Header / Logo Area */}
      <div className="h-16 flex items-center px-6 border-b border-gray-100 bg-brand-primary overflow-hidden whitespace-nowrap">
        <div className="flex items-center gap-3 text-white">
            <div className="min-w-[24px] flex items-center justify-center">
               <CompanyLogo className="w-6 h-6 text-white" />
            </div>
            <span 
              className={`font-bold text-lg tracking-tight transition-all duration-300 origin-left ${
                isHovered ? "opacity-100 scale-100 ml-0" : "opacity-0 scale-0 w-0 -ml-4"
              }`}
            >
              Analytics Portal
            </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 overflow-x-hidden">
        <div className={`px-6 mb-2 transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-0 hidden"}`}>
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 whitespace-nowrap">
                Dashboards
            </h3>
        </div>
        <ul className="space-y-1 px-3">
          {DASHBOARDS.map((dash) => {
            const Icon = dash.icon;
            const isActive = selectedId === dash.id;
            return (
              <li key={dash.id}>
                <button
                  onClick={() => onSelectDashboard(dash.id)}
                  title={!isHovered ? dash.name : undefined}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-md transition-colors duration-150 overflow-hidden whitespace-nowrap ${
                    isActive
                      ? "bg-brand-primary/10 text-brand-primary border-l-4 border-brand-primary"
                      : "text-gray-700 hover:bg-gray-50 hover:text-brand-primary"
                  }`}
                >
                  <div className="min-w-[20px] flex items-center justify-center">
                    <Icon className={`w-5 h-5 ${isActive ? "text-brand-primary" : "text-gray-400"}`} />
                  </div>
                  <span className={`transition-all duration-300 ${isHovered ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4 w-0"}`}>
                    {dash.name}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer / User Profile */}
      <div className="p-4 border-t border-gray-200 overflow-hidden">
        <button className="flex items-center gap-3 w-full p-2 hover:bg-gray-50 rounded-md transition whitespace-nowrap">
          <div className="w-8 h-8 min-w-[32px] rounded-full bg-brand-secondary text-white flex items-center justify-center font-bold text-xs">
            JD
          </div>
          <div className={`text-left transition-all duration-300 ${isHovered ? "opacity-100 w-auto ml-0" : "opacity-0 w-0 -ml-2"}`}>
            <p className="text-sm font-medium text-gray-900 truncate">Demo User</p>
            <p className="text-xs text-gray-500 truncate">View Only</p>
          </div>
          <Settings className={`w-4 h-4 text-gray-400 ml-auto transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-0 hidden"}`} />
        </button>
      </div>
    </aside>
  );
}
}