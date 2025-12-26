import React, { useMemo } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'

type Props = {
  curve: THREE.CatmullRomCurve3
  t: number
}

export default function Train({ curve, t }: Props) {
  const { viewport } = useThree()
  const scale = Math.max(0.8, Math.min(1.5, viewport.width / 10))

  const pos = useMemo(() => curve.getPointAt(t), [curve, t])
  const tangent = useMemo(() => curve.getTangentAt(t), [curve, t])

  const rotationY = Math.atan2(tangent.x, tangent.z) - Math.PI / 2

  return (
    <group 
      position={[pos.x, pos.y + 0.4 * scale, pos.z]} 
      rotation={[0, rotationY, 0]}
      castShadow
      receiveShadow
    >
      {/* Main Train Body */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.8 * scale, 0.6 * scale, 0.8 * scale]} />
        <meshStandardMaterial 
          color="#2563eb" 
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>
      
      {/* Front Nose */}
      <mesh position={[1.0 * scale, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.4 * scale, 0.5 * scale, 0.6 * scale]} />
        <meshStandardMaterial 
          color="#1d4ed8" 
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      
      {/* Windows */}
      <mesh position={[0, 0.1 * scale, 0.41 * scale]}>
        <boxGeometry args={[1.4 * scale, 0.3 * scale, 0.02 * scale]} />
        <meshStandardMaterial 
          color="#1e293b" 
          metalness={0.1}
          roughness={0.1}
          transparent
          opacity={0.8}
        />
      </mesh>
      
      <mesh position={[0, 0.1 * scale, -0.41 * scale]}>
        <boxGeometry args={[1.4 * scale, 0.3 * scale, 0.02 * scale]} />
        <meshStandardMaterial 
          color="#1e293b" 
          metalness={0.1}
          roughness={0.1}
          transparent
          opacity={0.8}
        />
      </mesh>
      
      {/* Headlights */}
      <mesh position={[1.25 * scale, 0, 0.2 * scale]}>
        <sphereGeometry args={[0.08 * scale]} />
        <meshStandardMaterial 
          color="#ffffff" 
          emissive="#ffffff"
          emissiveIntensity={0.8}
        />
      </mesh>
      
      <mesh position={[1.25 * scale, 0, -0.2 * scale]}>
        <sphereGeometry args={[0.08 * scale]} />
        <meshStandardMaterial 
          color="#ffffff" 
          emissive="#ffffff"
          emissiveIntensity={0.8}
        />
      </mesh>
      
      {/* Side Stripe */}
      <mesh position={[0, 0, 0.41 * scale]}>
        <boxGeometry args={[1.6 * scale, 0.08 * scale, 0.01 * scale]} />
        <meshStandardMaterial 
          color="#fbbf24" 
          emissive="#f59e0b"
          emissiveIntensity={0.3}
        />
      </mesh>
      
      <mesh position={[0, 0, -0.41 * scale]}>
        <boxGeometry args={[1.6 * scale, 0.08 * scale, 0.01 * scale]} />
        <meshStandardMaterial 
          color="#fbbf24" 
          emissive="#f59e0b"
          emissiveIntensity={0.3}
        />
      </mesh>
      
      {/* Wheels */}
      {/* Front wheels - Left side */}
      <mesh position={[0.6 * scale, -0.4 * scale, 0.5 * scale]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.2 * scale, 0.2 * scale, 0.1 * scale]} />
        <meshStandardMaterial 
          color="#374151" 
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      
      <mesh position={[-0.6 * scale, -0.4 * scale, 0.5 * scale]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.2 * scale, 0.2 * scale, 0.1 * scale]} />
        <meshStandardMaterial 
          color="#374151" 
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      
      {/* Front wheels - Right side */}
      <mesh position={[0.6 * scale, -0.4 * scale, -0.5 * scale]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.2 * scale, 0.2 * scale, 0.1 * scale]} />
        <meshStandardMaterial 
          color="#374151" 
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      
      <mesh position={[-0.6 * scale, -0.4 * scale, -0.5 * scale]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.2 * scale, 0.2 * scale, 0.1 * scale]} />
        <meshStandardMaterial 
          color="#374151" 
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      
      {/* Wheel rims/spokes */}
      {/* Front wheels - Left side rims */}
      <mesh position={[0.6 * scale, -0.4 * scale, 0.52 * scale]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.12 * scale, 0.12 * scale, 0.02 * scale]} />
        <meshStandardMaterial 
          color="#6b7280" 
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
      
      <mesh position={[-0.6 * scale, -0.4 * scale, 0.52 * scale]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.12 * scale, 0.12 * scale, 0.02 * scale]} />
        <meshStandardMaterial 
          color="#6b7280" 
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
      
      {/* Front wheels - Right side rims */}
      <mesh position={[0.6 * scale, -0.4 * scale, -0.52 * scale]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.12 * scale, 0.12 * scale, 0.02 * scale]} />
        <meshStandardMaterial 
          color="#6b7280" 
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
      
      <mesh position={[-0.6 * scale, -0.4 * scale, -0.52 * scale]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.12 * scale, 0.12 * scale, 0.02 * scale]} />
        <meshStandardMaterial 
          color="#6b7280" 
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
      
      {/* Axles connecting wheels */}
      <mesh position={[0.6 * scale, -0.4 * scale, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.05 * scale, 0.05 * scale, 1.0 * scale]} />
        <meshStandardMaterial 
          color="#1f2937" 
          metalness={0.7}
          roughness={0.4}
        />
      </mesh>
      
      <mesh position={[-0.6 * scale, -0.4 * scale, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.05 * scale, 0.05 * scale, 1.0 * scale]} />
        <meshStandardMaterial 
          color="#1f2937" 
          metalness={0.7}
          roughness={0.4}
        />
      </mesh>
    </group>
  )
}
