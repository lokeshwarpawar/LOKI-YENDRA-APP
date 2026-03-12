"use client";

import { Activity, ShieldCheck, User } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function DashboardHeader() {
  const isHealthy = true; // Simulated health state

  return (
    <header className="flex items-center justify-between p-4 bg-yellow-400 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] mb-6">
      <div className="flex items-center space-x-4">
        <div className="bg-white border-2 border-black p-2 flex items-center space-x-2">
          <ShieldCheck className="w-6 h-6 text-black" />
          <span className="font-black text-xl tracking-tighter uppercase">Loki-Yendra</span>
        </div>
        <div className="hidden md:flex items-center space-x-2 bg-black text-white px-3 py-1 font-bold">
          <span className="text-xs uppercase">Site:</span>
          <span>CH-DELTA-09</span>
        </div>
      </div>

      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2">
          <div className={`w-3 h-3 rounded-full border-2 border-black ${isHealthy ? 'bg-green-500 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]' : 'bg-red-500 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]'}`} />
          <span className="font-bold text-sm uppercase">System Health</span>
        </div>

        <button className="flex items-center space-x-2 bg-white border-4 border-black px-4 py-2 font-black hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <User className="w-5 h-5" />
          <span className="uppercase">Commander</span>
        </button>
      </div>
    </header>
  );
}
