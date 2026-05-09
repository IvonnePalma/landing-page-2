import { Float, Sphere, MeshDistortMaterial } from '@react-three/drei'

export function FloatingSphere() {
  return (
    <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.8}>
      <Sphere args={[1.2, 64, 64]} position={[0, 0, 0]}>
        <MeshDistortMaterial color="#050a10" distort={0.45} speed={1.5} roughness={0.1} metalness={0.9} />
      </Sphere>
      <Sphere args={[1.22, 64, 64]} position={[0, 0, 0]}>
        <meshBasicMaterial color="#6ee7f7" wireframe transparent opacity={0.08} />
      </Sphere>
    </Float>
  )
}
