import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function createSoftCircleTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, 'rgba(255, 252, 245, 1)');
    gradient.addColorStop(0.35, 'rgba(245, 232, 200, 0.72)');
    gradient.addColorStop(1, 'rgba(245, 232, 200, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function SnowField({ count, texture, animate }) {
  const pointsRef = useRef(null);

  const { geometry, speeds, phases } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    const phs = new Float32Array(count);

    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = Math.random() * 10 - 3.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;
      spd[i] = 0.32 + Math.random() * 0.48;
      phs[i] = Math.random() * Math.PI * 2;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return { geometry: geo, speeds: spd, phases: phs };
  }, [count]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((state, delta) => {
    if (!animate || !pointsRef.current) return;
    const dt = Math.min(delta, 0.05);
    const attr = pointsRef.current.geometry.attributes.position;
    const arr = attr.array;
    const t = state.clock.elapsedTime;

    for (let i = 0; i < count; i += 1) {
      const idx = i * 3;
      arr[idx + 1] -= speeds[i] * dt;
      arr[idx] += Math.sin(t * 0.6 + phases[i]) * 0.14 * dt;

      if (arr[idx + 1] < -3.8) {
        arr[idx + 1] = 6.2;
        arr[idx] = (Math.random() - 0.5) * 14;
      }
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        map={texture}
        color="#eef3ff"
        size={0.11}
        sizeAttenuation
        transparent
        opacity={0.78}
        depthWrite={false}
      />
    </points>
  );
}

function GoldSparkles({ count, texture, animate }) {
  const pointsRef = useRef(null);

  const { geometry, speeds, phases } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    const phs = new Float32Array(count);

    for (let i = 0; i < count; i += 1) {
      const radius = 0.7 + Math.random() * 3.8;
      const angle = Math.random() * Math.PI * 2;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = Math.random() * 6.5 - 2.6;
      positions[i * 3 + 2] = Math.sin(angle) * radius * 0.65 - 1.4;
      spd[i] = 0.18 + Math.random() * 0.34;
      phs[i] = Math.random() * Math.PI * 2;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return { geometry: geo, speeds: spd, phases: phs };
  }, [count]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((state, delta) => {
    if (!animate || !pointsRef.current) return;
    const dt = Math.min(delta, 0.05);
    const attr = pointsRef.current.geometry.attributes.position;
    const arr = attr.array;
    const t = state.clock.elapsedTime;

    for (let i = 0; i < count; i += 1) {
      const idx = i * 3;
      arr[idx + 1] += speeds[i] * dt;
      arr[idx] += Math.cos(t * 0.9 + phases[i]) * 0.12 * dt;

      if (arr[idx + 1] > 4.2) {
        arr[idx + 1] = -2.6;
      }
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        map={texture}
        color="#f0d394"
        size={0.14}
        sizeAttenuation
        transparent
        opacity={0.85}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function EnchantedPineTree({ animate }) {
  const groupRef = useRef(null);

  const ornamentCoords = useMemo(
    () => [
      { pos: [0.58, 0.58, 0.38], color: '#e8cd96', size: 0.068 },
      { pos: [-0.52, 0.32, 0.45], color: '#8c2338', size: 0.072 },
      { pos: [0.35, 1.32, 0.3], color: '#e8cd96', size: 0.06 },
      { pos: [-0.36, 1.1, 0.32], color: '#e8cd96', size: 0.058 },
      { pos: [0.76, -0.35, 0.56], color: '#8c2338', size: 0.076 },
      { pos: [-0.72, -0.52, 0.58], color: '#e8cd96', size: 0.072 },
      { pos: [0.18, -0.18, 0.72], color: '#e8cd96', size: 0.064 },
      { pos: [-0.22, -0.95, 0.85], color: '#8c2338', size: 0.078 },
      { pos: [0.52, -1.06, 0.78], color: '#e8cd96', size: 0.072 },
    ],
    []
  );

  useFrame((state, delta) => {
    if (!animate || !groupRef.current) return;
    const dt = Math.min(delta, 0.05);
    groupRef.current.rotation.y += dt * 0.14;
    groupRef.current.position.y = -0.58 + Math.sin(state.clock.elapsedTime * 0.65) * 0.04;
  });

  return (
    <group ref={groupRef} position={[0, -0.58, -1.9]}>
      {/* Trunk */}
      <mesh position={[0, -1.52, 0]}>
        <cylinderGeometry args={[0.16, 0.22, 0.55, 10]} />
        <meshStandardMaterial color="#2a1b14" roughness={0.9} />
      </mesh>

      {/* Four stylized emerald pine tiers */}
      <mesh position={[0, -0.82, 0]}>
        <coneGeometry args={[1.38, 1.45, 9]} />
        <meshStandardMaterial color="#0b362a" roughness={0.78} metalness={0.08} />
      </mesh>
      <mesh position={[0, -0.12, 0]} rotation={[0, 0.35, 0]}>
        <coneGeometry args={[1.12, 1.32, 9]} />
        <meshStandardMaterial color="#0f4738" roughness={0.74} metalness={0.1} />
      </mesh>
      <mesh position={[0, 0.58, 0]} rotation={[0, 0.7, 0]}>
        <coneGeometry args={[0.84, 1.18, 9]} />
        <meshStandardMaterial color="#135745" roughness={0.7} metalness={0.12} />
      </mesh>
      <mesh position={[0, 1.24, 0]} rotation={[0, 1.05, 0]}>
        <coneGeometry args={[0.52, 0.98, 9]} />
        <meshStandardMaterial color="#186650" roughness={0.66} metalness={0.14} />
      </mesh>

      {/* Antique gold topper star */}
      <mesh position={[0, 1.84, 0]}>
        <octahedronGeometry args={[0.17, 0]} />
        <meshStandardMaterial
          color="#f3daa3"
          emissive="#d4af6a"
          emissiveIntensity={0.85}
          roughness={0.22}
          metalness={0.8}
        />
      </mesh>

      {/* Subtle gold & burgundy ornaments */}
      {ornamentCoords.map((item, idx) => (
        <mesh key={idx} position={item.pos}>
          <sphereGeometry args={[item.size, 12, 12]} />
          <meshStandardMaterial
            color={item.color}
            emissive={item.color === '#e8cd96' ? '#d4af6a' : '#4f101d'}
            emissiveIntensity={0.35}
            roughness={0.28}
            metalness={0.72}
          />
        </mesh>
      ))}
    </group>
  );
}

function SceneRig({ isMobile, animate }) {
  const particleTexture = useMemo(() => createSoftCircleTexture(), []);

  useEffect(() => {
    return () => {
      particleTexture.dispose();
    };
  }, [particleTexture]);

  const snowCount = isMobile ? 120 : 260;
  const sparkleCount = isMobile ? 38 : 85;

  return (
    <>
      <ambientLight intensity={0.72} color="#9eb6e6" />
      <directionalLight position={[4, 6, 4]} intensity={1.2} color="#fff2d6" />
      <pointLight position={[0, 1.5, -0.4]} intensity={2.4} distance={8} color="#e8cd96" />
      <pointLight position={[0, -1.1, 0.6]} intensity={1.15} distance={6} color="#1b6b54" />
      <pointLight position={[-2.2, -0.6, 0.8]} intensity={1.1} distance={6} color="#7c1d31" />

      <EnchantedPineTree animate={animate} />
      <SnowField count={snowCount} texture={particleTexture} animate={animate} />
      <GoldSparkles count={sparkleCount} texture={particleTexture} animate={animate} />
    </>
  );
}

export default function WinterScene3D({ isMobile, active, reducedMotion, onReady }) {
  // Cap DPR at 1.5 on mobile, 2 on desktop
  const dpr = isMobile ? [1, 1.5] : [1, 2];
  // Pause 3D loop when Hero is off screen or tab is hidden; render 1 static frame under reduced motion
  const frameloop = reducedMotion ? 'demand' : active ? 'always' : 'never';

  return (
    <div className="hero-3d-layer" aria-hidden="true">
      <Canvas
        dpr={dpr}
        frameloop={frameloop}
        camera={{ position: [0, 0.25, 5.1], fov: 44, near: 0.1, far: 40 }}
        gl={{ alpha: true, antialias: !isMobile, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
          if (typeof onReady === 'function') {
            onReady();
          }
        }}
      >
        <SceneRig isMobile={isMobile} animate={active && !reducedMotion} />
      </Canvas>
    </div>
  );
}
