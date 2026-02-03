"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "./components/Sidebar";
import OmniEmbed from "./components/OmniEmbed";
import OmniChat from "./components/OmniChat";
import { useUser } from "./context/UserContext";

export default function Home() {
  // Set an initial ID that matches one of the IDs in Sidebar.tsx (dashboard fb007aa3)
  const [selectedDashboardId, setSelectedDashboardId] = useState("fb007aa3");
  const { user } = useUser();
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    if (!user) {
        router.push("/login");
    }
  }, [user, router]);

  if (!isClient || !user) return null;
  
  return (
    <div className="flex h-screen w-full bg-brand-bg font-sans">
      {/* Left Sidebar */}
      <Sidebar
        selectedId={selectedDashboardId}
        onSelectDashboard={setSelectedDashboardId}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 shadow-sm z-10">
            <h1 className="text-xl font-bold text-gray-800">
                Dashboard Overview
            </h1>
            <div className="flex items-center gap-4">
                <span className="text-sm text-gray-500">Welcome, {user.name}</span>
                <button className="px-4 py-2 bg-brand-accent text-white font-bold rounded-full text-sm hover:brightness-95 transition">
                    Export Report
                </button>
            </div>
        </header>

        {/* Dashboard Container */}
        <div className="flex-1 p-6 overflow-hidden">
            {/* We pass the selected UUID to the wrapper component, which handles the secure signing */}
            <OmniEmbed dashboardUuid={selectedDashboardId} />
        </div>
      </main>
      
      <OmniChat />
    </div>
  );
}