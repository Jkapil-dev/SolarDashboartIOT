import React, { useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows } from "@react-three/drei";
import { useSolarData } from "../hooks/useSolarData";

function SolarPanelModel({ azimuth, elevation }: { azimuth: number; elevation: number }) {
  const group = React.useRef<any>(null);

  useFrame(() => {
    if (group.current) {
      // Smooth interpolation for natural movement
      const targetY = (-(azimuth - 180) * Math.PI) / 180;
      const targetX = (-elevation * Math.PI) / 180;

      group.current.rotation.y += (targetY - group.current.rotation.y) * 0.1;
      group.current.rotation.x += (targetX - group.current.rotation.x) * 0.1;
    }
  });

  return (
    <group ref={group}>
      {/* Base Pole */}
      <mesh position={[0, -2.5, 0]}>
        <cylinderGeometry args={[0.4, 0.6, 5, 32]} />
        <meshStandardMaterial color="#475569" metalness={0.6} roughness={0.4} />
      </mesh>

      {/* Main Panel Frame */}
      <group position={[0, 0.8, 0]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[8.2, 0.3, 4.2]} />
          <meshStandardMaterial color="#64748b" metalness={0.8} roughness={0.3} />
        </mesh>

        {/* Solar Panels */}
        {[-3.2, -1.1, 1.1, 3.2].map((x, i) => (
          <mesh key={i} position={[x, 0.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.9, 3.7]} />
            <meshStandardMaterial 
              color="#0f172a" 
              metalness={0.95} 
              roughness={0.2}
              envMapIntensity={1.5}
            />
            {/* Grid Lines */}
            <mesh position={[0, 0, 0.02]}>
              <planeGeometry args={[1.8, 3.6]} />
              <meshBasicMaterial color="#bae6fd" transparent opacity={0.15} wireframe />
            </mesh>
          </mesh>
        ))}
      </group>

      {/* Highlight Edge */}
      <mesh position={[0, 1.1, 0]}>
        <boxGeometry args={[8.4, 0.1, 4.4]} />
        <meshStandardMaterial color="#67e8f9" metalness={1} emissive="#67e8f9" emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
}

export default function ThreeDView() {
  const { azimuth, elevation, connected } = useSolarData();

  const [manualMode, setManualMode] = useState(false);
  const [manualAzimuth, setManualAzimuth] = useState(azimuth);
  const [manualElevation, setManualElevation] = useState(elevation);

  // Sync manual values when live data changes (in auto mode)
  useEffect(() => {
    if (!manualMode) {
      setManualAzimuth(azimuth);
      setManualElevation(elevation);
    }
  }, [azimuth, elevation, manualMode]);

  const displayAzimuth = manualMode ? manualAzimuth : azimuth;
  const displayElevation = manualMode ? manualElevation : elevation;

  return (
    <div className="h-full min-h-[calc(100vh-140px)] flex flex-col p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-3xl font-semibold text-white tracking-tight">3D Solar Tracker</h2>
          <p className="text-sm text-gray-400 font-mono">Real-time Dual Axis Visualization</p>
        </div>

        <div className="flex items-center gap-4">
          <div className={`px-4 py-1.5 rounded-full text-xs font-mono flex items-center gap-2 ${connected ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
            <div className={`w-2 h-2 rounded-full ${connected ? 'bg-green-400 animate-pulse' : 'bg-red-500'}`} />
            {connected ? 'LIVE HARDWARE' : 'SIMULATION MODE'}
          </div>

          <button 
            onClick={() => setManualMode(!manualMode)}
            className={`px-5 py-2 rounded-lg font-mono text-xs font-bold tracking-widest transition-all ${
              manualMode ? "bg-secondary text-black" : "bg-white/10 hover:bg-white/20 text-white border border-white/20"
            }`}
          >
            {manualMode ? "MANUAL MODE" : "AUTO MODE"}
          </button>
        </div>
      </div>

      <div className="flex-1 glass-panel rounded-2xl overflow-hidden flex flex-col lg:flex-row border border-white/10">
        {/* 3D Canvas */}
        <div className="flex-1 relative min-h-[500px]">
          <Canvas camera={{ position: [6, 5, 10], fov: 42 }}>
            <color attach="background" args={['#0a0a0a']} />
            <ambientLight intensity={0.6} />
            <directionalLight position={[12, 15, 8]} intensity={2} color="#ffedd5" />
            <pointLight position={[-8, 5, -10]} intensity={0.8} color="#67e8f9" />

            <SolarPanelModel azimuth={displayAzimuth} elevation={displayElevation} />

            <ContactShadows position={[0, -3.5, 0]} opacity={0.6} scale={25} blur={3} color="#ff8c00" />
            <Environment preset="sunset" />
            <OrbitControls 
              enablePan={true}
              enableZoom={true}
              minDistance={5}
              maxDistance={22}
              autoRotate={!connected}
              autoRotateSpeed={0.3}
            />
          </Canvas>
        </div>

        {/* Side Panel */}
        <div className="w-full lg:w-96 bg-surface-container/90 border-t lg:border-l border-white/10 p-6 flex flex-col">
          <h3 className="font-mono uppercase text-xs tracking-[0.1em] text-gray-400 mb-6">CURRENT POSITION</h3>
          
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-black/40 border border-secondary/30 rounded-xl p-5 text-center">
              <div className="text-4xl font-mono text-secondary font-semibold">{displayAzimuth.toFixed(1)}°</div>
              <div className="text-xs tracking-widest uppercase mt-1 text-gray-500">Azimuth</div>
            </div>
            <div className="bg-black/40 border border-primary/30 rounded-xl p-5 text-center">
              <div className="text-4xl font-mono text-primary font-semibold">{displayElevation.toFixed(1)}°</div>
              <div className="text-xs tracking-widest uppercase mt-1 text-gray-500">Elevation</div>
            </div>
          </div>

          {/* Manual Controls */}
          {manualMode && (
            <div className="space-y-8">
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-3">TARGET AZIMUTH</label>
                <input 
                  type="range" min="0" max="360" step="0.5"
                  value={manualAzimuth}
                  onChange={(e) => setManualAzimuth(Number(e.target.value))}
                  className="w-full accent-secondary"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-400 mb-3">TARGET ELEVATION</label>
                <input 
                  type="range" min="0" max="90" step="0.5"
                  value={manualElevation}
                  onChange={(e) => setManualElevation(Number(e.target.value))}
                  className="w-full accent-primary"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}