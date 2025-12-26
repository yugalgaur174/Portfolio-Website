import { useMemo, useEffect, useRef } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { Html, OrbitControls, Stars, Environment } from '@react-three/drei'
import * as THREE from 'three'
import { getCurve, getTubeGeometry } from './Track'
import Train from './Train'
import stations from './stations'

type Props = {
  t: number
  onStationClick: (index: number) => void
  isMoving: boolean
  currentStation: number
  activeModal: string | null
}

function EnvironmentalElements() {
  const staticScale = 1.5 // Fixed scale for environment
  
  // Pre-calculate static shrub positions so they don't change on re-render
  const shrubPositions = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => {
      const angle = (i / 20) * Math.PI * 2
      const radius = 20 + (i % 3) * 8 // Increased minimum radius to avoid track
      const x = Math.cos(angle) * radius
      const z = Math.sin(angle) * radius
      return { x: x * staticScale, y: 0.2 * staticScale, z: z * staticScale }
    })
  }, [])

  // Pre-calculate static rock rotations
  const rockRotations = useMemo(() => {
    return [
      [-18, 0, 5], [15, 0, -8], [-10, 0, 12], [22, 0, 3],
      [-28, 0, -5], [25, 0, 15], [-5, 0, -18], [12, 0, 20]
    ].map((_, i) => [
      (i * 0.3) % 0.5,           // x rotation based on index
      (i * 0.7) % (Math.PI),     // y rotation based on index  
      (i * 0.2) % 0.5            // z rotation based on index
    ] as [number, number, number])
  }, [])
  
  return (
    <group>
      {/* Distant Mountains */}
      {[-40, -25, -10, 15, 30, 45].map((x, i) => (
        <mesh key={`mountain-${i}`} position={[x * staticScale, 2 * staticScale, -30 * staticScale]} castShadow>
          <coneGeometry args={[8 * staticScale, 12 * staticScale, 6]} />
          <meshStandardMaterial 
            color={i % 2 === 0 ? "#4a5568" : "#2d3748"} 
            roughness={0.9}
            metalness={0.1}
          />
        </mesh>
      ))}
      
      {/* Desert Hills */}
      {[-20, -5, 10, 25].map((x, i) => (
        <mesh key={`hill-${i}`} position={[x * staticScale, 0.5 * staticScale, 20 * staticScale]} receiveShadow>
          <sphereGeometry args={[6 * staticScale, 8, 6]} />
          <meshStandardMaterial 
            color="#d69e2e" 
            roughness={0.8}
            metalness={0.1}
          />
        </mesh>
      ))}
      
      {/* Desert Cacti - Positioned safely away from track */}
      {[
        [-20, 0, 15], [18, 0, -20], [-12, 0, 25], [30, 0, 12], 
        [-35, 0, -15], [28, 0, 20], [-25, 0, -25], [20, 0, 30]
      ].map((pos, i) => (
        <group key={`cactus-${i}`} position={[pos[0] * staticScale, pos[1] * staticScale, pos[2] * staticScale]}>
          {/* Main trunk */}
          <mesh castShadow>
            <cylinderGeometry args={[0.3 * staticScale, 0.4 * staticScale, 3 * staticScale]} />
            <meshStandardMaterial color="#2f855a" roughness={0.8} />
          </mesh>
          {/* Arms */}
          <mesh position={[0.8 * staticScale, 0.8 * staticScale, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.2 * staticScale, 0.25 * staticScale, 1.5 * staticScale]} />
            <meshStandardMaterial color="#2f855a" roughness={0.8} />
          </mesh>
        </group>
      ))}
      
      {/* Desert Rocks - Positioned safely away from track */}
      {[
        [-25, 0, 12], [22, 0, -18], [-15, 0, 22], [35, 0, 8],
        [-40, 0, -12], [32, 0, 25], [-12, 0, -28], [20, 0, 35]
      ].map((pos, i) => (
        <mesh 
          key={`rock-${i}`} 
          position={[pos[0] * staticScale, pos[1] * staticScale, pos[2] * staticScale]}
          rotation={rockRotations[i]}
          castShadow
          receiveShadow
        >
          <dodecahedronGeometry args={[1.2 * staticScale]} />
          <meshStandardMaterial 
            color="#a0aec0" 
            roughness={0.9}
            metalness={0.1}
          />
        </mesh>
      ))}
      
      {/* Small Desert Buildings/Structures */}
      {[
        [-35, 0, -15], [30, 0, -10], [-25, 0, 25], [35, 0, 20]
      ].map((pos, i) => (
        <group key={`building-${i}`} position={[pos[0] * staticScale, pos[1] * staticScale, pos[2] * staticScale]}>
          {/* Main building */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[4 * staticScale, 3 * staticScale, 3 * staticScale]} />
            <meshStandardMaterial 
              color={i % 2 === 0 ? "#e2e8f0" : "#cbd5e0"} 
              roughness={0.7}
              metalness={0.1}
            />
          </mesh>
          {/* Roof */}
          <mesh position={[0, 2 * staticScale, 0]} castShadow>
            <coneGeometry args={[3 * staticScale, 1.5 * staticScale, 4]} />
            <meshStandardMaterial color="#9c4221" roughness={0.8} />
          </mesh>
        </group>
      ))}
      
      {/* Desert Shrubs - Now with fixed positions */}
      {shrubPositions.map((pos, i) => (
        <mesh 
          key={`shrub-${i}`} 
          position={[pos.x, pos.y, pos.z]}
          castShadow
        >
          <sphereGeometry args={[0.8 * staticScale, 6, 4]} />
          <meshStandardMaterial 
            color="#38a169" 
            roughness={0.9}
            metalness={0.1}
          />
        </mesh>
      ))}
      
      {/* Sky Dome */}
      <mesh scale={[100, 100, 100]}>
        <sphereGeometry args={[1, 32, 16]} />
        <meshBasicMaterial 
          color="#87ceeb" 
          side={THREE.BackSide}
          transparent
          opacity={0.8}
        />
      </mesh>
    </group>
  )
}

function RailwayTies({ curve, scale }: { curve: THREE.CatmullRomCurve3, scale: number }) {
  const ties = useMemo(() => {
    const tiePositions = []
    const tieCount = 50
    
    for (let i = 0; i <= tieCount; i++) {
      const t = i / tieCount
      const pos = curve.getPointAt(t)
      const tangent = curve.getTangentAt(t)
      const angle = Math.atan2(tangent.x, tangent.z)
      tiePositions.push({ position: pos, rotation: angle })
    }
    
    return tiePositions
  }, [curve])

  return (
    <group>
      {ties.map((tie, i) => (
        <mesh 
          key={i} 
          position={[tie.position.x, tie.position.y - 0.05 * scale, tie.position.z]}
          rotation={[0, tie.rotation, 0]}
        >
          <boxGeometry args={[0.8 * scale, 0.08 * scale, 0.12 * scale]} />
          <meshStandardMaterial color="#4a5568" roughness={0.8} />
        </mesh>
      ))}
    </group>
  )
}

function SceneContent({ t, onStationClick, isMoving, currentStation, activeModal }: Props) {
  const { viewport, camera } = useThree()
  const scale = Math.max(1.0, Math.min(2.0, viewport.width / 10))

  const curve = useMemo(() => getCurve(scale), [scale])
  const tube = useMemo(() => getTubeGeometry(curve, scale), [curve, scale])

  useEffect(() => {
    camera.position.set(0, 3 * scale, 12 * scale)
    camera.lookAt(0, 0, 0)
    camera.updateProjectionMatrix()
  }, [camera, scale])

  return (
    <>
      {/* Environment */}
      <Stars radius={300} depth={60} count={1000} factor={6} saturation={0} fade speed={1} />
      <Environment preset="night" />
      
      {/* 3D Header Text in Scene */}
      {!activeModal && (
        <Html 
          position={[0, 8, 0]} 
          center
          distanceFactor={15}
          style={{ pointerEvents: 'none' }}
        >
          <div style={{
            textAlign: 'center',
            color: '#ffffff'
          }}>
            <h1 style={{
              fontSize: '80px',
              fontWeight: '700',
              margin: '0 0 30px 0',
              color: '#ffffff',
              textShadow: '0 0 30px rgba(255, 255, 255, 1), 0 0 60px rgba(100, 255, 218, 0.8)',
              letterSpacing: '-0.02em',
              whiteSpace: 'nowrap'
            }}>
              YUGAL GAUR
            </h1>
            <p style={{
              fontSize: '40px',
              color: '#ffffff',
              fontWeight: '600',
              letterSpacing: '0.1em',
              margin: 0,
              textShadow: '0 0 20px rgba(255, 255, 255, 0.9), 0 0 40px rgba(37, 99, 235, 0.8)',
              background: 'rgba(37, 99, 235, 0.2)',
              padding: '15px 50px',
              borderRadius: '50px',
              border: '2px solid rgba(255, 255, 255, 0.3)',
              whiteSpace: 'nowrap',
              backdropFilter: 'blur(10px)'
            }}>
              Software Developer
            </p>
          </div>
        </Html>
      )}
      {/* Environmental Elements */}
      <EnvironmentalElements />
      <ambientLight intensity={0.4} color="#4a5568" />
      <directionalLight 
        position={[10, 10, 5]} 
        intensity={0.8} 
        color="#ffffff"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <pointLight position={[0, 5, 0]} intensity={0.5} color="#64ffda" />
      
      {/* Ground plane - Fixed position */}
      <mesh position={[0, -4.5, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[300, 300]} />
        <meshStandardMaterial 
          color="#d69e2e" 
          roughness={0.9}
          metalness={0.1}
        />
      </mesh>

      {/* Railway track */}
      <mesh geometry={tube} castShadow receiveShadow> 
        <meshStandardMaterial 
          color="#718096" 
          metalness={0.7} 
          roughness={0.3}
          emissive="#2d3748"
          emissiveIntensity={0.1}
        />
      </mesh>

      {/* Railway ties */}
      <RailwayTies curve={curve} scale={scale} />

      {/* Train */}
      <Train curve={curve} t={t} />

      {/* Stations */}
      {stations.map((station) => {
        const pos = curve.getPointAt(station.t)
        const tangent = curve.getTangentAt(station.t)
        const angle = Math.atan2(tangent.x, tangent.z)
        const isActive = currentStation === station.index
        
        return (
          <group key={station.index} position={[pos.x, pos.y, pos.z]} rotation={[0, angle, 0]}>
            {/* Station Shed Structure - Simple Flat Roof */}
            
            {/* Flat Roof Canopy - Solid rectangular cover */}
            <mesh position={[0, 0.9 * scale, 0]} castShadow receiveShadow>
              <boxGeometry args={[3 * scale, 0.1 * scale, 2 * scale]} />
              <meshStandardMaterial 
                color="#4b5563" 
                metalness={0.7}
                roughness={0.3}
              />
            </mesh>
            
            {/* Roof Edge Trim */}
            <mesh position={[0, 0.95 * scale, 0]} castShadow>
              <boxGeometry args={[3.1 * scale, 0.05 * scale, 2.1 * scale]} />
              <meshStandardMaterial 
                color="#374151" 
                metalness={0.8}
                roughness={0.2}
              />
            </mesh>
            
            {/* Support Pillars - 4 pillars */}
            {([
              [-1.4 * scale, 0, -0.9 * scale],
              [1.4 * scale, 0, -0.9 * scale],
              [-1.4 * scale, 0, 0.9 * scale],
              [1.4 * scale, 0, 0.9 * scale]
            ] as [number, number, number][]).map((pillarPos, i) => (
              <mesh key={i} position={pillarPos} castShadow receiveShadow>
                <cylinderGeometry args={[0.08 * scale, 0.1 * scale, 1.8 * scale]} />
                <meshStandardMaterial 
                  color="#1f2937" 
                  metalness={0.3}
                  roughness={0.8}
                />
              </mesh>
            ))}
            
            {/* Platform Left Side */}
            <mesh position={[-1.2 * scale, -0.05 * scale, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.8 * scale, 0.2 * scale, 2.2 * scale]} />
              <meshStandardMaterial 
                color="#e5e7eb" 
                metalness={0.1}
                roughness={0.9}
              />
            </mesh>
            
            {/* Platform Right Side */}
            <mesh position={[1.2 * scale, -0.05 * scale, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.8 * scale, 0.2 * scale, 2.2 * scale]} />
              <meshStandardMaterial 
                color="#e5e7eb" 
                metalness={0.1}
                roughness={0.9}
              />
            </mesh>
            
            {/* Platform Edge Strips */}
            <mesh position={[-0.8 * scale, 0.05 * scale, 0]} castShadow>
              <boxGeometry args={[0.05 * scale, 0.03 * scale, 2.2 * scale]} />
              <meshStandardMaterial 
                color="#fbbf24" 
                emissive="#f59e0b"
                emissiveIntensity={0.3}
              />
            </mesh>
            
            <mesh position={[0.8 * scale, 0.05 * scale, 0]} castShadow>
              <boxGeometry args={[0.05 * scale, 0.03 * scale, 2.2 * scale]} />
              <meshStandardMaterial 
                color="#fbbf24" 
                emissive="#f59e0b"
                emissiveIntensity={0.3}
              />
            </mesh>
            
            {/* Station Lighting under canopy */}
            <mesh position={[0, 0.75 * scale, 0]}>
              <sphereGeometry args={[0.06 * scale]} />
              <meshStandardMaterial 
                color="#ffffff" 
                emissive="#f8fafc"
                emissiveIntensity={0.8}
              />
            </mesh>
            
            {/* Station Name on top of shed */}
            <Html 
              distanceFactor={15} 
              position={[0, 1.1 * scale, 0]}
              style={{ 
                pointerEvents: isMoving ? 'none' : 'auto',
                display: activeModal ? 'none' : 'block'
              }}
            >
              <button 
                className={`station-btn ${isActive ? 'active' : ''} ${isMoving ? 'disabled' : ''}`}
                onClick={() => !isMoving && onStationClick(station.index)}
                style={{
                  background: isActive ? 'linear-gradient(135deg, #3b82f6, #1d4ed8)' : 'rgba(15, 23, 42, 0.9)',
                  color: '#ffffff',
                  border: isActive ? '2px solid #60a5fa' : '1px solid rgba(148, 163, 184, 0.3)',
                  padding: '12px 24px',
                  borderRadius: '8px',
                  cursor: isMoving ? 'not-allowed' : 'pointer',
                  fontSize: '16px',
                  fontWeight: '600',
                  backdropFilter: 'blur(10px)',
                  boxShadow: isActive ? '0 0 20px rgba(59, 130, 246, 0.5)' : '0 4px 12px rgba(0, 0, 0, 0.3)',
                  transition: 'all 0.3s ease',
                  opacity: isMoving ? 0.6 : 1,
                  transform: isActive ? 'scale(1.05)' : 'scale(1)',
                  whiteSpace: 'nowrap'
                }}
              >
                {station.name}
              </button>
            </Html>
          </group>
        )
      })}
    </>
  )
}

export default function Scene({ t, onStationClick, isMoving, currentStation, activeModal }: Props) {
  const controlsRef = useRef<any>(null)

  const handleZoomIn = () => {
    if (controlsRef.current) {
      const controls = controlsRef.current
      const camera = controls.object
      const direction = new THREE.Vector3()
      camera.getWorldDirection(direction)
      camera.position.addScaledVector(direction, 2)
      controls.update()
    }
  }

  const handleZoomOut = () => {
    if (controlsRef.current) {
      const controls = controlsRef.current
      const camera = controls.object
      const direction = new THREE.Vector3()
      camera.getWorldDirection(direction)
      camera.position.addScaledVector(direction, -2)
      controls.update()
    }
  }

  const handleResetView = () => {
    if (controlsRef.current) {
      const controls = controlsRef.current
      const camera = controls.object
      
      // Reset to better overview position
      camera.position.set(0, 6, 24)
      controls.target.set(0, 0, 0)
      controls.update()
    }
  }

  return (
    <div style={{ width: '100vw', height: '100vh', background: 'transparent', position: 'relative' }}>
      <Canvas 
        camera={{ position: [0, 3, 12], fov: 50 }}
        shadows
        style={{ width: '100%', height: '100%' }}
      >
        <SceneContent 
          t={t} 
          onStationClick={onStationClick} 
          isMoving={isMoving}
          currentStation={currentStation}
          activeModal={activeModal}
        />
        <OrbitControls 
          ref={controlsRef}
          enablePan={false} 
          enableRotate={true} 
          enableZoom={true}
          zoomToCursor={true}
          maxPolarAngle={Math.PI / 2.2}
          minDistance={8}
          maxDistance={25}
        />
      </Canvas>
      
      {/* Resume Button - Top Right */}
      {!activeModal && (
        <div style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          zIndex: 100
        }}>
          <a 
            href="https://drive.google.com/file/d/1z5kgRujZ1N_8xiAkMWJe6qLB--_F5odv/view?usp=sharing" 
            target="_blank" 
            rel="noopener noreferrer"
            style={{
              display: 'inline-block',
              background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
              color: '#ffffff',
              border: '2px solid #60a5fa',
              padding: '12px 20px',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '600',
              textDecoration: 'none',
              backdropFilter: 'blur(10px)',
              boxShadow: '0 0 20px rgba(59, 130, 246, 0.5), 0 4px 12px rgba(0, 0, 0, 0.3)',
              transition: 'all 0.3s ease',
              whiteSpace: 'nowrap'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)'
              e.currentTarget.style.boxShadow = '0 0 25px rgba(59, 130, 246, 0.7), 0 6px 16px rgba(0, 0, 0, 0.4)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)'
              e.currentTarget.style.boxShadow = '0 0 20px rgba(59, 130, 246, 0.5), 0 4px 12px rgba(0, 0, 0, 0.3)'
            }}
          >
            📄 Resume
          </a>
        </div>
      )}
      
      {/* Zoom Controls */}
      {!activeModal && (
        <div style={{
          position: 'absolute',
          bottom: '20px',
          right: '20px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          zIndex: 100
        }}>
          {/* Zoom Label */}
          <div style={{
            color: '#94a3b8',
            fontSize: '12px',
            fontWeight: '500',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            Controls
          </div>
          
          {/* Zoom Buttons - Horizontal */}
          <div style={{
            display: 'flex',
            flexDirection: 'row',
            gap: '4px'
          }}>
            <button
              onClick={handleZoomIn}
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '6px',
                border: '1px solid rgba(148, 163, 184, 0.3)',
                background: 'rgba(15, 23, 42, 0.9)',
                color: '#ffffff',
                fontSize: '18px',
                fontWeight: 'bold',
                cursor: 'pointer',
                backdropFilter: 'blur(10px)',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
                transition: 'all 0.2s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(59, 130, 246, 0.8)'
                e.currentTarget.style.transform = 'scale(1.05)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(15, 23, 42, 0.9)'
                e.currentTarget.style.transform = 'scale(1)'
              }}
            >
              +
            </button>
            
            <button
              onClick={handleZoomOut}
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '6px',
                border: '1px solid rgba(148, 163, 184, 0.3)',
                background: 'rgba(15, 23, 42, 0.9)',
                color: '#ffffff',
                fontSize: '18px',
                fontWeight: 'bold',
                cursor: 'pointer',
                backdropFilter: 'blur(10px)',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
                transition: 'all 0.2s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(59, 130, 246, 0.8)'
                e.currentTarget.style.transform = 'scale(1.05)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(15, 23, 42, 0.9)'
                e.currentTarget.style.transform = 'scale(1)'
              }}
            >
              −
            </button>
            
            <button
              onClick={handleResetView}
              title="Reset to original view"
              style={{
                width: '48px',
                height: '32px',
                borderRadius: '6px',
                border: '1px solid rgba(148, 163, 184, 0.3)',
                background: 'rgba(15, 23, 42, 0.9)',
                color: '#ffffff',
                fontSize: '11px',
                fontWeight: 'bold',
                cursor: 'pointer',
                backdropFilter: 'blur(10px)',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
                transition: 'all 0.2s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(34, 197, 94, 0.8)'
                e.currentTarget.style.transform = 'scale(1.05)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(15, 23, 42, 0.9)'
                e.currentTarget.style.transform = 'scale(1)'
              }}
            >
              Reset
            </button>
          </div>
        </div>
      )}
      
      {/* Footer Message */}
      {!activeModal && (
        <div style={{
          position: 'absolute',
          bottom: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 100,
          textAlign: 'center'
        }}>
          <div style={{
            color: '#94a3b8',
            fontSize: '12px',
            fontWeight: '400',
            letterSpacing: '0.3px',
            textShadow: '0 2px 4px rgba(0, 0, 0, 0.5)',
            background: 'rgba(15, 23, 42, 0.7)',
            padding: '8px 16px',
            borderRadius: '20px',
            border: '1px solid rgba(148, 163, 184, 0.2)',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)'
          }}>
            🚂 This railway journey represents my professional path - explore each station by clicking on it!
          </div>
        </div>
      )}
    </div>
  )
}
