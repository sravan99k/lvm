import { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Instance, Instances, Environment, Sphere } from '@react-three/drei';
import * as THREE from 'three';

// Hook to detect mobile devices
const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const mobileWidth = window.innerWidth < 768;
      const hasTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      setIsMobile(mobileWidth || hasTouch);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return isMobile;
};

// --- Animated Equalizer Bars ---
function EqualizerBars({ count = 20, width = 10 }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Generate random initial phases for the "music" movement
  const phases = useMemo(() => Array.from({ length: count }, () => Math.random() * Math.PI * 2), [count]);

  useFrame((state) => {
    if (!meshRef.current) return;

    const time = state.clock.getElapsedTime();
    const gap = width / count;

    for (let i = 0; i < count; i++) {
      // Calculate X position centered
      const x = (i * gap) - (width / 2) + (gap / 2);

      // Simulating audio frequency data with sine waves
      // Combine multiple waves for more "random/musical" feel
      const wave1 = Math.sin(time * 3 + phases[i]);
      const wave2 = Math.sin(time * 7 + i * 0.5);
      const height = (Math.abs(wave1 * wave2) * 1.5 + 0.1) * 0.5; // Reduced height scaling significantly

      dummy.position.set(x, -1, -2); // Moved up
      dummy.scale.set(0.3, height, 0.3); // Reduced thickness
      dummy.updateMatrix();

      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]} >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        color="#a78bfa" // Violet-400
        emissive="#7c3aed" // Violet-600
        emissiveIntensity={0.6} // Increased intensity
        roughness={0.1}
        metalness={0.8}
        transparent
        opacity={0.4} // Increased opacity slightly
      />
    </instancedMesh>
  );
}

// --- Floating Particles ---
function Particles({ count = 50 }) {
  const { viewport } = useThree();

  const particles = useMemo(() => {
    return Array.from({ length: count }, () => ({
      position: [
        (Math.random() - 0.5) * viewport.width * 1.5,
        (Math.random() - 0.5) * viewport.height * 1.5,
        (Math.random() - 0.5) * 10
      ] as [number, number, number],
      scale: Math.random() * 0.5 + 0.1
    }));
  }, [viewport]);

  return (
    <Instances range={count}>
      <sphereGeometry args={[0.2, 16, 16]} />
      <meshStandardMaterial
        color="#ddd6fe" // Violet-200
        emissive="#8b5cf6"
        emissiveIntensity={0.3}
        transparent
        opacity={0.3}
      />
      {particles.map((data, i) => (
        <Float key={i} speed={1} rotationIntensity={1} floatIntensity={2}>
          <Particle position={data.position} scale={data.scale} />
        </Float>
      ))}
    </Instances>
  );
}

function Particle({ position, scale }: { position: [number, number, number], scale: number }) {
  return <Instance position={position} scale={scale} />;
}

// --- Large Floating Balls ---
function FloatingBalls() {
  return (
    <group>
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1.5}>
        <mesh position={[-4, 2, -3]} scale={1.2}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial
            color="#8b5cf6"
            transparent
            opacity={0.1}
            roughness={0}
            metalness={0.5}
          />
        </mesh>
      </Float>
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <mesh position={[4, -2, -4]} scale={1.5}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial
            color="#7c3aed"
            transparent
            opacity={0.08}
            roughness={0}
            metalness={0.5}
          />
        </mesh>
      </Float>
      <Float speed={1} rotationIntensity={0.2} floatIntensity={1}>
        <mesh position={[0, 3, -5]} scale={2}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial
            color="#a78bfa"
            transparent
            opacity={0.05}
            roughness={0}
            metalness={0.1}
          />
        </mesh>
      </Float>
    </group>
  );
}


// --- Main Scene ---
function Scene() {
  const { viewport } = useThree();

  return (
    <group>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} color="#c084fc" />
      <spotLight position={[-10, -10, -10]} intensity={0.5} color="#8b5cf6" />

      {/* Equalizer in background */}
      <group position={[0, 0, -5]}>
        {/* Main wide equalizer */}
        <EqualizerBars count={32} width={viewport.width * 1.5} />
      </group>

      {/* Floating dreamy particles */}
      <Particles count={40} />

      {/* Large Floating Orbs */}
      <FloatingBalls />

    </group>
  );
}

export function MusicBackground() {
  const isMobile = useIsMobile();

  // Don't render Three.js on mobile - too performance intensive
  if (isMobile) {
    return null;
  }

  return (
    <div className="absolute inset-0 -z-10 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        {/* Removed solid background color to allow CSS background to show */}
        <fog attach="fog" args={['#0a0a0a', 5, 25]} />
        <Scene />
      </Canvas>
    </div>
  );
}
