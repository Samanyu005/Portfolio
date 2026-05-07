'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Box, Sphere, Octahedron, Float } from '@react-three/drei'
import * as THREE from 'three'

interface SkillIconProps {
  position: [number, number, number]
  type: 'box' | 'sphere' | 'octahedron'
  color: string
  scale?: number
}

export default function SkillIcon3D({
  position,
  type,
  color,
  scale = 0.5,
}: SkillIconProps) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.5
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3
    }
  })

  const material = (
    <meshStandardMaterial
      color={color}
      metalness={0.7}
      roughness={0.2}
      emissive={color}
      emissiveIntensity={0.3}
    />
  )

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group position={position} scale={scale}>
        {type === 'box' && (
          <Box ref={meshRef} args={[1, 1, 1]}>
            {material}
          </Box>
        )}
        {type === 'sphere' && (
          <Sphere ref={meshRef} args={[0.5, 32, 32]}>
            {material}
          </Sphere>
        )}
        {type === 'octahedron' && (
          <Octahedron ref={meshRef} args={[0.6]}>
            {material}
          </Octahedron>
        )}
      </group>
    </Float>
  )
}
