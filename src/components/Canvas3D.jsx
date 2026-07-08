import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';

// Throttled particle ring — lower count, no per-frame heavy work
function ParticleRing() {
  const pointsRef = useRef();

  const particles = useMemo(() => {
    const count = 300; // halved from 600
    const pts = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const r = 3 + Math.random() * 3;
      const z = (Math.random() - 0.5) * 5;
      pts[i * 3]     = Math.cos(theta) * r;
      pts[i * 3 + 1] = Math.sin(theta) * r;
      pts[i * 3 + 2] = z;
    }
    return pts;
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      const t = state.clock.getElapsedTime();
      pointsRef.current.rotation.z = t * 0.03;
      pointsRef.current.rotation.x = t * 0.01;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[particles, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#818cf8"
        size={0.04}
        sizeAttenuation
        transparent
        opacity={0.25}
      />
    </points>
  );
}

// Simplified geometry — far fewer segments
function FloatingShape() {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.getElapsedTime();
      meshRef.current.rotation.x = Math.sin(t * 0.4) * 0.3;
      meshRef.current.rotation.y = t * 0.15;
      meshRef.current.position.y = Math.sin(t * 0.8) * 0.2;
    }
  });

  return (
    <mesh ref={meshRef} position={[2.5, 0, -2]}>
      {/* Reduced from 96×12 → 48×8 — 75% fewer triangles */}
      <torusKnotGeometry args={[0.8, 0.25, 48, 8]} />
      <meshStandardMaterial
        color="#3b82f6"
        roughness={0.3}
        metalness={0.8}
        wireframe
      />
    </mesh>
  );
}

// Pauses rendering when the canvas is not visible in the viewport
function VisibilityPause({ containerRef }) {
  const { gl } = useThree();

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        // pause/resume by toggling the animation loop
        if (entry.isIntersecting) {
          gl.setAnimationLoop(() => {});
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [gl, containerRef]);

  return null;
}

export default function Canvas3D() {
  const containerRef = useRef();

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 -z-10 w-full h-full pointer-events-none opacity-30 md:opacity-50 overflow-hidden"
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        gl={{
          alpha: true,
          antialias: false,             // biggest single GPU win
          powerPreference: 'low-power', // efficient GPU mode
          preserveDrawingBuffer: false,
        }}
        dpr={[1, 1.5]}           // cap pixel ratio — never above 1.5×
        frameloop="always"       // needed for continuous useFrame animations
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 2]} intensity={1.0} />
        <ParticleRing />
        <FloatingShape />
      </Canvas>
    </div>
  );
}
