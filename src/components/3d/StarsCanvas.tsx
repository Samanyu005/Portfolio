'use client'

import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import StarsBackground from './StarsBackground'

export default function StarsCanvas() {
  return (
    <Canvas camera={{ position: [0, 0, 1] }}>
      <Suspense fallback={null}>
        <StarsBackground />
      </Suspense>
    </Canvas>
  )
}
