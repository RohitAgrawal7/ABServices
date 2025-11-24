import { Canvas } from "@react-three/fiber";
import { OrbitControls, Sphere, MeshDistortMaterial, Float } from "@react-three/drei";

export default function Hero3DBackground() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 8], fov: 75 }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 10, 5]} intensity={1} color="#00D4FF" />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.3} />

        <Float speed={5} rotationIntensity={1} floatIntensity={2}>
          <Sphere args={[2.5, 128, 128]} scale={2.3}>
            <MeshDistortMaterial
              color="#FFD700"
              distort={0.6}
              speed={3}
              roughness={0}
              metalness={1}
              emissive="#FFD700"
              emissiveIntensity={0.6}
            />
          </Sphere>
        </Float>

        {[...Array(15)].map((_, i) => (
          <Float key={i} speed={2 + i * 0.3}>
            <Sphere args={[0.3, 64, 64]} position={[
              (Math.random() - 0.5) * 18,
              (Math.random() - 0.5) * 18,
              -6
            ]}>
              <meshStandardMaterial color="#00D4FF" emissive="#00D4FF" emissiveIntensity={1} />
            </Sphere>
          </Float>
        ))}
      </Canvas>
    </div>
  );
}