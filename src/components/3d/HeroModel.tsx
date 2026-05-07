'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Icosahedron, MeshDistortMaterial, GradientTexture } from '@react-three/drei'
import * as THREE from 'three'

interface HeroModelProps {
  isMobile?: boolean
}

export default function HeroModel({ isMobile = false }: HeroModelProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const scale = isMobile ? 0.7 : 1

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.15
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2
    }
  })

  return (
    <group scale={scale}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <pointLight position={[-10, -10, -5]} color="#915EFF" intensity={1} />
      <pointLight position={[10, -10, 5]} color="#00CEF7" intensity={0.5} />

      <Icosahedron ref={meshRef} args={[1.2, 4]} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color="#151030"
          attach="material"
          distort={0.3}
          speed={2}
          roughness={0.4}
          metalness={0.8}
        >
          <GradientTexture
            stops={[0, 0.5, 1]}
            colors={['#915EFF', '#00CEF7', '#FF6B6B']}
          />
        </MeshDistortMaterial>
      </Icosahedron>

      {/* Orbiting particles */}
      {[...Array(8)].map((_, i) => (
        <OrbitingParticle key={i} index={i} />
      ))}
    </group>
  )
}

function OrbitingParticle({ index }: { index: number }) {
  const meshRef = useRef<THREE.Mesh>(null)
  const radius = 2 + index * 0.2
  const speed = 0.5 + index * 0.1
  const offset = (index * Math.PI * 2) / 8

  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.elapsedTime * speed + offset
      meshRef.current.position.x = Math.cos(t) * radius
      meshRef.current.position.z = Math.sin(t) * radius
      meshRef.current.position.y = Math.sin(t * 2) * 0.5
    }
  })

  const color = index % 2 === 0 ? '#915EFF' : '#00CEF7'

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.05, 16, 16]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={2}
      />
    </mesh>
  )
}
