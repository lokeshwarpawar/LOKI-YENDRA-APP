"use client";

import { Download, Plus, Trash2, Camera } from "lucide-react";
import { useState } from "react";

interface CameraItem {
  id: string;
  type: string;
  price: number;
}

export function SidebarBOQ() {
  const [cameras, setCameras] = useState<CameraItem[]>([
    { id: "1", type: "PTZ-ULTRA-4K", price: 1200 },
    { id: "2", type: "FIXED-DOME-EXT", price: 450 },
    { id: "3", type: "FIXED-DOME-EXT", price: 450 },
  ]);

  const total = cameras.reduce((acc, cam) => acc + cam.price, 0);
  const gst = total * 0.18;
  const grandTotal = total + gst;

  return (
    <aside className="w-80 flex flex-col h-full bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-4">
      <div className="flex items-center space-x-2 mb-6 border-b-4 border-black pb-4">
        <Camera className="w-6 h-6" />
        <h2 className="font-black text-2xl uppercase italic tracking-widest">BOQ-ALPHA</h2>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 pr-2">
        {cameras.map((cam, idx) => (
          <div key={cam.id} className="p-3 bg-cyan-100 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex justify-between items-center group">
            <div>
              <p className="font-black text-xs uppercase text-gray-600">UNIT-0{idx + 1}</p>
              <p className="font-black text-sm">{cam.type}</p>
              <p className="font-black text-xs mt-1 bg-white inline-block px-1 border-2 border-black">${cam.price}</p>
            </div>
            <button className="p-1 hover:bg-red-500 hover:text-white transition-colors border-2 border-transparent hover:border-black rounded-sm">
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t-4 border-black space-y-3 bg-violet-100 p-4 border-4 border-black">
        <div className="flex justify-between font-bold text-sm">
          <span>SUBTOTAL</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <div className="flex justify-between font-bold text-sm">
          <span>GST (18%)</span>
          <span>${gst.toFixed(2)}</span>
        </div>
        <div className="flex justify-between font-black text-xl pt-2 border-t-2 border-black border-dashed">
          <span>TOTAL</span>
          <span>${grandTotal.toFixed(2)}</span>
        </div>

        <button className="w-full mt-4 bg-lime-400 border-4 border-black py-4 flex items-center justify-center space-x-2 font-black text-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all uppercase italic tracking-tighter">
          <Download className="w-6 h-6" />
          <span>Export GST Invoice</span>
        </button>
      </div>
    </aside>
  );
}
