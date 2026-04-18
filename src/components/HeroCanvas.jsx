import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { useRef } from 'react';

function CrystalGroup({ scrollProgress }) {
  const groupRef = useRef();
  const { clock } = useThree();

  useFrame(() => {
    if (!groupRef.current) return;
    const t = clock.elapsedTime;
    groupRef.current.rotation.y += 0.0025;
    groupRef.current.rotation.x += 0.0008;
    groupRef.current.position.y = Math.sin(t * 0.7) * 0.18;
    const targetX = (scrollProgress || 0) * 2.8;
    groupRef.current.position.x +=
      (targetX - groupRef.current.position.x) * 0.07;
  });

  const shards = [
    { pos: [0, 0, 0],           scale: 1.05, color: '#3D1F00' },
    { pos: [1.3, 0.65, -0.55],  scale: 0.60, color: '#5C2E00' },
    { pos: [-1.05, -0.45, 0.3], scale: 0.70, color: '#2A1500' },
    { pos: [0.4, -1.0, 0.6],    scale: 0.42, color: '#6B3800' },
  ];

  return (
    <group ref={groupRef}>
      {shards.map((s, i) => (
        <mesh key={i} position={s.pos} scale={s.scale}>
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color={s.color}
            emissive="#E8A045"
            emissiveIntensity={0.55}
            roughness={0.12}
            metalness={0.90}
            flatShading
          />
        </mesh>
      ))}
    </group>
  );
}

export default function HeroCanvas({ scrollProgress }) {
  return (
    <Canvas
      gl={{ alpha: true, antialias: true }}
      camera={{ position: [0, 0, 5.5], fov: 42 }}
      style={{ width: '100%', height: '100%', background: 'transparent' }}
    >
      <ambientLight intensity={0.25} color="#4A2800" />
      <pointLight position={[4, 3, 3]}  intensity={2.2} color="#E8A045" />
      <pointLight position={[-3, -2, 2]} intensity={1.4} color="#C0441A" />
      <pointLight position={[0, 5, 1]}  intensity={0.8} color="#F5C06A" />
      <CrystalGroup scrollProgress={scrollProgress} />
      <EffectComposer>
        <Bloom
          luminanceThreshold={0.25}
          intensity={1.5}
          radius={0.5}
        />
      </EffectComposer>
    </Canvas>
  );
}
