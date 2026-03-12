"use client";

import { DashboardHeader } from "../../components/DashboardHeader";
import { SidebarBOQ } from "../../components/SidebarBOQ";
import { FloorPlanMap } from "../../components/FloorPlanMap";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-white p-6 flex flex-col font-sans">
      {/* Background Grid Pattern (Neo-Brutalist aesthetic) */}
      <div className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
      
      <div className="relative z-10 flex flex-col h-[calc(100vh-3rem)]">
        <DashboardHeader />
        
        <main className="flex-1 flex space-x-6 min-h-0 overflow-hidden pb-4">
          <div className="flex-1 flex flex-col space-y-4">
            <FloorPlanMap />
            
            {/* Quick Stats Footer */}
            <div className="flex space-x-4">
              <div className="bg-cyan-200 border-4 border-black p-4 flex-1 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <p className="font-black uppercase text-xs">Total Coverage</p>
                <p className="font-black text-2xl">84.2%</p>
              </div>
              <div className="bg-pink-300 border-4 border-black p-4 flex-1 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <p className="font-black uppercase text-xs">Blind Spots</p>
                <p className="font-black text-2xl">12 Det.</p>
              </div>
              <div className="bg-white border-4 border-black p-4 flex-1 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <p className="font-black uppercase text-xs">AI Inference</p>
                <p className="font-black text-2xl">LAT: 12ms</p>
              </div>
            </div>
          </div>
          
          <SidebarBOQ />
        </main>
      </div>
    </div>
  );
}
