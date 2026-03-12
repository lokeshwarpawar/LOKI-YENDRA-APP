"use client";

import { motion } from "framer-motion";
import { Terminal, Shield, Activity, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="p-8 space-y-12">
      {/* Hero Section */}
      <section className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="inline-block bg-warning-orange text-black px-4 py-1 font-bold uppercase skew-x-[-12deg]"
          >
            System Status: Operational
          </motion.div>
          <h2 className="text-7xl font-black uppercase leading-none tracking-tighter">
            Command <br />
            <span className="text-cyber-blue">The Future</span>
          </h2>
          <p className="text-xl max-w-md border-l-4 border-cyber-blue pl-4 italic">
            Neo-Brutalist interface for the next generation of industrial automation and security monitoring.
          </p>
          <div className="flex gap-4">
            <button className="bg-cyber-blue text-black border-4 border-black px-8 py-3 font-black uppercase text-xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
              Initialize System
            </button>
            <button className="bg-white text-black border-4 border-black px-8 py-3 font-black uppercase text-xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
              View Logs
            </button>
          </div>
        </div>

        <div className="relative aspect-square bg-black border-4 border-white flex items-center justify-center overflow-hidden group">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
          <motion.div 
            animate={{ 
              rotate: 360,
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              duration: 20, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="w-64 h-64 border-[12px] border-cyber-blue flex items-center justify-center"
          >
            <Zap size={120} className="text-warning-orange fill-warning-orange" />
          </motion.div>
          <div className="absolute bottom-4 right-4 bg-white text-black p-4 font-black">
            LOKI_v2.0.4
          </div>
        </div>
      </section>

      {/* Grid Section */}
      <section className="grid md:grid-cols-3 gap-8">
        {[
          { icon: <Shield size={40} />, title: "Security", desc: "Hardened perimeter defense systems" },
          { icon: <Activity size={40} />, title: "Real-time", desc: "Sub-millisecond latency monitoring" },
          { icon: <Terminal size={40} />, title: "Control", desc: "Full-stack industrial automation" },
        ].map((item, i) => (
          <div key={i} className="bg-charcoal border-4 border-white p-8 hover:bg-cyber-blue hover:text-black transition-colors group">
            <div className="mb-4 text-warning-orange group-hover:text-black">{item.icon}</div>
            <h3 className="text-3xl font-black uppercase mb-2">{item.title}</h3>
            <p className="font-bold">{item.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
