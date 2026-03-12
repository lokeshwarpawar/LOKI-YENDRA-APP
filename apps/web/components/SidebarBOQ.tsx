"use client";

import { Download, Plus, Trash2, Camera, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface CameraItem {
  id: string;
  type: string;
  price: number;
}

export function SidebarBOQ() {
  const [cameras, setCameras] = useState<CameraItem[]>([
    { id: "1", type: "PTZ-ULTRA-4K-AI", price: 1450 },
    { id: "2", type: "NIGHT-VISION-PRO", price: 680 },
    { id: "3", type: "NIGHT-VISION-PRO", price: 680 },
  ]);

  const total = cameras.reduce((acc, cam) => acc + cam.price, 0);
  const gst = total * 0.18;
  const grandTotal = total + gst;

  return (
    <aside className="w-80 flex flex-col h-full glass-panel overflow-hidden">
      <div className="p-6 border-b border-white/10 bg-white/5">
        <div className="flex items-center space-x-3">
          <ShieldCheck className="w-6 h-6 text-[#00d1ff]" />
          <h2 className="font-black text-xl uppercase tracking-tighter">BOQ Engine <span className="text-[#00d1ff]">v4</span></h2>
        </div>
        <p className="text-[10px] text-gray-500 font-bold tracking-widest uppercase mt-2">Active Site: YENDRA_HQ_01</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
        <AnimatePresence>
          {cameras.map((cam, idx) => (
            <motion.div 
              key={cam.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="p-4 bg-white/5 border border-white/5 rounded-xl flex justify-between items-center group hover:bg-white/10 transition-colors"
            >
              <div>
                <p className="text-[9px] font-bold text-[#00d1ff] tracking-widest uppercase mb-1">UNIT-0{idx + 1}</p>
                <p className="font-bold text-sm text-gray-200">{cam.type}</p>
                <p className="font-mono text-xs mt-1 text-gray-400">₹ {cam.price.toLocaleString()}</p>
              </div>
              <button 
                onClick={() => setCameras(cameras.filter(c => c.id !== cam.id))}
                className="p-2 opacity-0 group-hover:opacity-100 hover:text-red-400 transition-all"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="p-6 bg-[#00d1ff]/5 border-t border-white/10 space-y-3">
        <div className="flex justify-between font-bold text-xs text-gray-400 tracking-widest uppercase">
          <span>Subtotal</span>
          <span className="text-white">₹ {total.toLocaleString()}</span>
        </div>
        <div className="flex justify-between font-bold text-xs text-gray-400 tracking-widest uppercase">
          <span>GST (18%)</span>
          <span className="text-white">₹ {gst.toLocaleString()}</span>
        </div>
        
        <div className="h-[1px] w-full bg-white/10 my-4 border-dashed border-t" />

        <div className="flex justify-between items-end">
          <span className="font-black text-[10px] tracking-[0.3em] uppercase text-[#00d1ff]">Total Amount</span>
          <span className="font-black text-2xl tracking-tighter text-white">₹ {grandTotal.toLocaleString()}</span>
        </div>

        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full mt-6 bg-[#00d1ff] text-[#0a0a0a] py-4 rounded-xl flex items-center justify-center space-x-2 font-black text-sm uppercase tracking-[0.2em] shadow-[0_10px_30px_rgba(0,209,255,0.3)] transition-all"
        >
          <Download className="w-5 h-5" />
          <span>Export GST Invoice</span>
        </motion.button>
      </div>
    </aside>
  );
}
