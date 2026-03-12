"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Plane } from "@react-three/drei";
import { useRef, useState } from "react";
import * as THREE from "three";
import { Upload, Camera, Target } from "lucide-react";
import { motion } from "framer-motion";

function CameraFOV({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Camera Body */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[0.5, 0.5, 1]} />
        <meshStandardMaterial color="#333" />
      </mesh>
      
      {/* FOV Cone (Cyber Blue) */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 2.5]}>
        <coneGeometry args={[2, 5, 32]} />
        <meshStandardMaterial color="#00d1ff" transparent opacity={0.3} />
      </mesh>
    </group>
  );
}

function BlindSpot({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (ref.current) {
      const s = 1 + Math.sin(state.clock.elapsedTime * 6) * 0.1;
      ref.current.scale.set(s, s, s);
      if (!Array.isArray(ref.current.material)) {
        ref.current.material.opacity = 0.4 + Math.sin(state.clock.elapsedTime * 6) * 0.2;
      }
    }
  });

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.4, 32, 32]} />
      <meshStandardMaterial color="#ff4d4d" transparent opacity={0.6} emissive="#ff0000" emissiveIntensity={0.5} />
    </mesh>
  );
}

export function FloorPlanMap() {
  const [cameras, setCameras] = useState([{ id: 1, pos: [0, 0, 0] as [number, number, number] }]);

  const addCamera = () => {
    const newPos: [number, number, number] = [
      (Math.random() - 0.5) * 20,
      0,
      (Math.random() - 0.5) * 20
    ];
    setCameras([...cameras, { id: Date.now(), pos: newPos }]);
  };

  return (
    <div className="flex-1 h-full relative bg-[#0f0f0f] overflow-hidden">
      {/* UI Overlays */}
      <div className="absolute top-4 left-4 z-10 flex flex-col space-y-3">
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="glass-panel px-4 py-2 flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-[#00d1ff] hover:bg-white/5 transition-colors"
        >
          <Upload className="w-4 h-4" />
          <span>Upload CAD / PDF</span>
        </motion.button>

        <motion.button 
          onClick={addCamera}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-[#00d1ff] text-[#0a0a0a] px-4 py-2 flex items-center space-x-2 text-xs font-black uppercase tracking-widest rounded-xl hover:shadow-[0_0_20px_rgba(0,209,255,0.5)] transition-all"
        >
          <Camera className="w-4 h-4" />
          <span>Deploy Camera</span>
        </motion.button>
      </div>

      <div className="absolute bottom-6 left-6 z-10 glass-panel p-4 flex flex-col space-y-2 text-[10px] font-bold tracking-widest uppercase">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 bg-[#00d1ff] opacity-40 rounded-full shadow-[0_0_10px_#00d1ff]" />
          <span className="text-gray-400">Optimal Coverage</span>
        </div>
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 bg-[#ff4d4d] rounded-full shadow-[0_0_10px_#ff4d4d] animate-pulse" />
          <span className="text-gray-400">Blind Spot Detected</span>
        </div>
      </div>

      <div className="absolute top-4 right-4 z-10 glass-panel px-4 py-2 border-l-4 border-l-[#00d1ff]">
        <div className="flex items-center space-x-2">
          <Target className="w-4 h-4 text-[#00d1ff]" />
          <span className="text-[10px] font-black uppercase tracking-widest">AI Heatmap Engine v2.4</span>
        </div>
      </div>

      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[15, 15, 15]} />
        <OrbitControls makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 2.1} />
        
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00d1ff" />
        <gridHelper args={[60, 60, 0x333333, 0x1a1a1a]} />

        {/* Floor Plan Placeholder */}
        <Plane args={[40, 40]} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
          <meshStandardMaterial color="#0a0a0a" />
        </Plane>

        {/* Simulated Cameras */}
        {cameras.map((c) => (
          <CameraFOV key={c.id} position={c.pos} />
        ))}

        {/* Simulated Blind Spots */}
        <BlindSpot position={[8, 0, 6]} />
        <BlindSpot position={[-5, 0, 10]} />
        <BlindSpot position={[12, 0, -4]} />
      </Canvas>
    </div>
  );
}
