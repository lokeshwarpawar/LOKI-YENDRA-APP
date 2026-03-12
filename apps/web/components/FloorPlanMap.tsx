"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Plane } from "@react-three/drei";
import { useRef, useState } from "react";
import * as THREE from "three";
import { Upload, Camera, Trash2 } from "lucide-react";

function CameraFOV({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Camera Body */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[0.5, 0.5, 1]} />
        <meshStandardMaterial color="black" />
      </mesh>
      
      {/* FOV Cone (Translucent Blue) */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 2.5]}>
        <coneGeometry args={[2, 5, 32]} />
        <meshStandardMaterial color="#3b82f6" transparent opacity={0.3} />
      </mesh>
    </group>
  );
}

function BlindSpot({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (ref.current) {
      const s = 1 + Math.sin(state.clock.elapsedTime * 4) * 0.2;
      ref.current.scale.set(s, s, s);
      if (Array.isArray(ref.current.material)) {
        // Handle array
      } else {
        ref.current.material.opacity = 0.5 + Math.sin(state.clock.elapsedTime * 4) * 0.2;
      }
    }
  });

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.4, 32, 32]} />
      <meshStandardMaterial color="#ef4444" transparent opacity={0.6} />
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
    <div className="flex-1 h-full relative bg-gray-100 border-4 border-black overflow-hidden shadow-[inset_8px_8px_0px_0px_rgba(0,0,0,0.1)]">
      {/* UI Overlays */}
      <div className="absolute top-4 left-4 z-10 space-y-4">
        <button className="bg-white border-4 border-black p-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all flex items-center space-x-2 font-black uppercase">
          <Upload className="w-5 h-5" />
          <span>Upload Floor Plan</span>
        </button>

        <button 
          onClick={addCamera}
          className="bg-lime-300 border-4 border-black p-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all flex items-center space-x-2 font-black uppercase w-full">
          <Camera className="w-5 h-5" />
          <span>Deploy Camera</span>
        </button>
      </div>

      <div className="absolute bottom-4 right-4 z-10 bg-black text-white p-4 border-2 border-white font-mono text-xs">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-blue-500 opacity-50 border border-white" />
          <span>FOV Coverage</span>
        </div>
        <div className="flex items-center space-x-2 mt-1">
          <div className="w-3 h-3 bg-red-500 border border-white" />
          <span>Blind Spot (Critical)</span>
        </div>
      </div>

      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[10, 10, 10]} />
        <OrbitControls makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 2.1} />
        
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1.5} />
        <gridHelper args={[50, 50, 0x000000, 0xcccccc]} />

        {/* Floor Plan Placeholder */}
        <Plane args={[30, 30]} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
          <meshStandardMaterial color="#ffffff" />
        </Plane>

        {/* Simulated Cameras */}
        {cameras.map((c) => (
          <CameraFOV key={c.id} position={c.pos} />
        ))}

        {/* Simulated Blind Spots */}
        <BlindSpot position={[5, 0, 5]} />
        <BlindSpot position={[-3, 0, 8]} />
        <BlindSpot position={[8, 0, -2]} />
      </Canvas>

      <div className="absolute top-4 right-4 z-10 flex flex-col space-y-2">
        <div className="bg-white border-4 border-black p-2 font-black uppercase text-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          Live FOV Analytics
        </div>
      </div>
    </div>
  );
}
