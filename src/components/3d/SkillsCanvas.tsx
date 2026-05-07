'use client'

import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import FloatingSphere from './FloatingSphere'

export default function SkillsCanvas() {
  return (
    <Canvas>
      <Suspense fallback={null}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        <FloatingSphere position={[0, 0, 0]} color="#915EFF" size={1.5} />
      </Suspense>
    </Canvas>
  )
}
