"use client";

import { DashboardHeader } from "../../components/DashboardHeader";
import { SidebarBOQ } from "../../components/SidebarBOQ";
import { FloorPlanMap } from "../../components/FloorPlanMap";
import { motion } from "framer-motion";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-6 flex flex-col font-sans selection:bg-[#00d1ff] selection:text-black">
      {/* Background Grid Pattern */}
      <div className="fixed inset-0 z-0 opacity-[0.05] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
      
      {/* Glow effects */}
      <div className="fixed top-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#00d1ff] opacity-[0.05] blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#ff8c00] opacity-[0.03] blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 flex flex-col h-[calc(100vh-3rem)]">
        <DashboardHeader />
        
        <main className="flex-1 flex space-x-6 min-h-0 overflow-hidden pb-4 mt-4">
          <div className="flex-1 flex flex-col space-y-4">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex-1 overflow-hidden rounded-2xl border border-white/10"
            >
              <FloorPlanMap />
            </motion.div>
            
            {/* Quick Stats Footer */}
            <div className="grid grid-cols-3 gap-4">
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="glass-panel p-4 flex flex-col justify-center border-l-4 border-l-[#00d1ff]"
              >
                <p className="font-bold uppercase text-[10px] tracking-[0.2em] text-gray-400">Total Coverage</p>
                <div className="flex items-end space-x-2">
                  <p className="font-black text-3xl text-[#00d1ff]">84.2%</p>
                  <p className="text-green-400 text-xs font-bold mb-1">+2.4%</p>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="glass-panel p-4 flex flex-col justify-center border-l-4 border-l-[#ff8c00]"
              >
                <p className="font-bold uppercase text-[10px] tracking-[0.2em] text-gray-400">Blind Spots</p>
                <div className="flex items-end space-x-2">
                  <p className="font-black text-3xl text-[#ff8c00]">12</p>
                  <p className="text-red-400 text-xs font-bold mb-1">CRITICAL</p>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="glass-panel p-4 flex flex-col justify-center border-l-4 border-l-white"
              >
                <p className="font-bold uppercase text-[10px] tracking-[0.2em] text-gray-400">AI Logic Sync</p>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <p className="font-black text-2xl tracking-tighter">LAT: 12ms</p>
                </div>
              </motion.div>
            </div>
          </div>
          
          <SidebarBOQ />
        </main>
      </div>
    </div>
  );
}
