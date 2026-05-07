'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Torus, Float, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

export default function FloatingRings() {
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)
  const ring3Ref = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = t * 0.3
      ring1Ref.current.rotation.y = t * 0.2
    }
    
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = t * 0.2
      ring2Ref.current.rotation.z = t * 0.3
    }
    
    if (ring3Ref.current) {
      ring3Ref.current.rotation.y = t * 0.4
      ring3Ref.current.rotation.z = t * 0.2
    }
  })

  return (
    <group>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <Torus ref={ring1Ref} args={[1.5, 0.05, 16, 100]} position={[0, 0, 0]}>
          <meshStandardMaterial
            color="#915EFF"
            emissive="#915EFF"
            emissiveIntensity={0.5}
            metalness={0.9}
            roughness={0.1}
          />
        </Torus>
      </Float>

      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
        <Torus ref={ring2Ref} args={[1.8, 0.03, 16, 100]} position={[0, 0, 0]}>
          <meshStandardMaterial
            color="#00CEF7"
            emissive="#00CEF7"
            emissiveIntensity={0.3}
            metalness={0.9}
            roughness={0.1}
          />
        </Torus>
      </Float>

      <Float speed={2.5} rotationIntensity={0.7} floatIntensity={1.2}>
        <Torus ref={ring3Ref} args={[2.1, 0.02, 16, 100]} position={[0, 0, 0]}>
          <meshStandardMaterial
            color="#FF6B6B"
            emissive="#FF6B6B"
            emissiveIntensity={0.2}
            metalness={0.9}
            roughness={0.1}
          />
        </Torus>
      </Float>
    </group>
  )
}
