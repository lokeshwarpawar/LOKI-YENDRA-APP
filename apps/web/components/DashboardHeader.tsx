"use client";

import { Activity, Bell, Search, User, Shield, Menu } from "lucide-react";
import { motion } from "framer-motion";

export function DashboardHeader() {
  return (
    <header className="flex items-center justify-between mb-2">
      <div className="flex items-center space-x-8">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-[#00d1ff] rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(0,209,255,0.4)]">
            <Shield className="w-6 h-6 text-[#0a0a0a]" />
          </div>
          <div>
            <h1 className="font-black text-2xl tracking-tighter leading-none">YENDRA <span className="text-[#00d1ff]">SOP</span></h1>
            <p className="text-[9px] font-bold text-gray-500 tracking-[0.3em] uppercase mt-1">Command Center Alpha</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center space-x-6">
          {["Intelligence", "Devices", "Analytics", "Network"].map((item) => (
            <motion.a 
              key={item}
              href="#"
              whileHover={{ scale: 1.05 }}
              className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 hover:text-[#00d1ff] transition-colors"
            >
              {item}
            </motion.a>
          ))}
        </nav>
      </div>

      <div className="flex items-center space-x-4">
        <div className="hidden lg:flex items-center glass-panel px-4 py-2 space-x-3">
          <Search className="w-4 h-4 text-gray-500" />
          <input 
            type="text" 
            placeholder="Search assets..." 
            className="bg-transparent border-none outline-none text-[10px] font-bold tracking-widest uppercase w-32 placeholder:text-gray-600"
          />
        </div>

        <div className="flex items-center space-x-2">
          <motion.button 
            whileHover={{ scale: 1.1 }}
            className="p-3 glass-panel text-gray-400 hover:text-white"
          >
            <Bell className="w-4 h-4" />
          </motion.button>
          
          <motion.button 
            whileHover={{ scale: 1.1 }}
            className="p-3 glass-panel border-l-4 border-l-[#00d1ff] flex items-center space-x-3 group"
          >
            <User className="w-4 h-4 text-[#00d1ff]" />
            <div className="text-left hidden sm:block">
              <p className="text-[9px] font-black uppercase tracking-widest leading-none">Admin-01</p>
              <p className="text-[7px] font-bold text-gray-500 tracking-widest mt-1">YENDRA_SYS_ROOT</p>
            </div>
          </motion.button>
        </div>
      </div>
    </header>
  );
}
