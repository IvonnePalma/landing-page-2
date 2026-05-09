import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { ParticleField } from './ParticleField'
import { FloatingSphere } from './FloatingSphere'

export function HeroCanvas() {
  return (
    <Canvas camera={{ position: [0, 0, 4], fov: 60 }} style={{ background: 'transparent' }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1.5} color="#6ee7f7" />
      <pointLight position={[-5, -5, -5]} intensity={0.5} color="#a78bfa" />
      <Suspense fallback={null}>
        <ParticleField />
        <FloatingSphere />
      </Suspense>
    </Canvas>
  )
}
