import { Float, OrbitControls, Sparkles } from '@react-three/drei';
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group } from 'three';

type Scene3DProps = {
  accent: string;
  scene: 'torus' | 'orb' | 'rings';
};

function AnimatedCore({ accent, scene }: Scene3DProps) {
  const group = useRef<Group>(null);

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.16;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.22) * 0.12;
  });

  return (
    <group ref={group}>
      {scene === 'torus' && (
        <Float speed={1.2} rotationIntensity={0.35} floatIntensity={0.45}>
          <mesh>
            <torusKnotGeometry args={[1.02, 0.3, 180, 24]} />
            <meshStandardMaterial color={accent} metalness={0.72} roughness={0.2} emissive={accent} emissiveIntensity={0.13} />
          </mesh>
          <mesh scale={1.34}>
            <torusGeometry args={[1.1, 0.012, 12, 120]} />
            <meshStandardMaterial color="#ffffff" metalness={0.9} roughness={0.28} transparent opacity={0.48} />
          </mesh>
        </Float>
      )}

      {scene === 'orb' && (
        <Float speed={1.5} rotationIntensity={0.55} floatIntensity={0.6}>
          <mesh>
            <icosahedronGeometry args={[1.18, 5]} />
            <meshPhysicalMaterial color={accent} metalness={0.28} roughness={0.12} transmission={0.18} thickness={1.4} clearcoat={1} clearcoatRoughness={0.1} />
          </mesh>
          <mesh scale={1.52}>
            <icosahedronGeometry args={[1.18, 1]} />
            <meshBasicMaterial color={accent} wireframe transparent opacity={0.24} />
          </mesh>
        </Float>
      )}

      {scene === 'rings' && (
        <Float speed={1.1} rotationIntensity={0.3} floatIntensity={0.4}>
          {[0, 1, 2].map((ring) => (
            <mesh key={ring} rotation={[0.55 + ring * 0.52, 0.2 + ring * 0.7, ring * 0.35]} scale={1 + ring * 0.18}>
              <torusGeometry args={[0.8, 0.055, 20, 120]} />
              <meshStandardMaterial color={ring === 1 ? '#f3f0e8' : accent} metalness={0.8} roughness={0.22} />
            </mesh>
          ))}
          <mesh>
            <sphereGeometry args={[0.34, 48, 48]} />
            <meshStandardMaterial color={accent} metalness={0.45} roughness={0.15} emissive={accent} emissiveIntensity={0.2} />
          </mesh>
        </Float>
      )}
    </group>
  );
}

export default function Scene3D({ accent, scene }: Scene3DProps) {
  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight position={[4, 5, 5]} intensity={3.2} color="#fff6e8" />
      <pointLight position={[-4, -2, 3]} intensity={18} color={accent} distance={9} />
      <pointLight position={[3, 1, -4]} intensity={12} color="#7385ff" distance={10} />
      <AnimatedCore accent={accent} scene={scene} />
      <Sparkles count={90} scale={8} size={2.1} speed={0.28} color={accent} opacity={0.65} />
      <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.35} minPolarAngle={Math.PI / 2.8} maxPolarAngle={Math.PI / 1.8} />
    </>
  );
}
