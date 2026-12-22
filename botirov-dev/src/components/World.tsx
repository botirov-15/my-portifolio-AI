import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Stars, Sparkles, Torus, Icosahedron, MeshDistortMaterial } from '@react-three/drei'
import { Suspense, useRef } from 'react'
import * as THREE from 'three'

function Portal() {
  const ring = useRef<THREE.Mesh>(null!)
  const core = useRef<THREE.Mesh>(null!)
  useFrame((state, delta) => {
    if (ring.current) { ring.current.rotation.z += delta * 0.12; ring.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.18) * 0.12 }
    if (core.current) { core.current.rotation.y += delta * 0.2; core.current.rotation.x += delta * 0.08 }
  })
  return <group position={[1.65, 0.05, -1.4]}>
    <mesh ref={ring}><torusGeometry args={[1.55, 0.055, 18, 160]} /><meshStandardMaterial color="#6282ff" emissive="#315dff" emissiveIntensity={2.3} metalness={0.8} roughness={0.2} /></mesh>
    <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[1.3, 0.012, 12, 120]} /><meshBasicMaterial color="#9c7bff" transparent opacity={0.8} /></mesh>
    <mesh ref={core}><icosahedronGeometry args={[0.82, 3]} /><MeshDistortMaterial color="#101b4b" emissive="#1b3da9" emissiveIntensity={0.8} roughness={0.2} metalness={0.75} distort={0.28} speed={1.3} /></mesh>
    <pointLight color="#426bff" intensity={12} distance={8} />
  </group>
}
function Architecture() {
  const group = useRef<THREE.Group>(null!)
  useFrame((s) => { if (group.current) { group.current.rotation.y = Math.sin(s.clock.elapsedTime * 0.12) * 0.08; group.current.position.y = Math.sin(s.clock.elapsedTime * 0.3) * 0.08 } })
  return <group ref={group} position={[-2.8, -0.7, -3]}>
    <mesh rotation={[0.2, 0.4, 0.1]}><octahedronGeometry args={[1.25, 0]} /><meshStandardMaterial color="#141a2d" metalness={0.95} roughness={0.22} wireframe /></mesh>
    <mesh position={[0, -1.2, 0]} rotation={[0, 0, Math.PI / 4]}><boxGeometry args={[2.4, 0.035, 2.4]} /><meshStandardMaterial color="#607cff" emissive="#294bff" emissiveIntensity={1.2} metalness={0.8} /></mesh>
  </group>
}
function Scene() {
  return <>
    <ambientLight intensity={0.42} />
    <pointLight position={[-4, 3, 2]} color="#4a6bff" intensity={4} />
    <pointLight position={[3, -2, -2]} color="#8b5cf6" intensity={3} />
    <Stars radius={90} depth={45} count={1600} factor={3} saturation={0.2} fade speed={0.35} />
    <Sparkles count={100} scale={[13, 8, 8]} size={2} speed={0.25} opacity={0.55} color="#9bb4ff" />
    <Portal /><Architecture />
    <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.7}><mesh position={[4, 1.4, -4]} rotation={[0.4, 0.6, 0.2]}><dodecahedronGeometry args={[0.52, 0]} /><meshStandardMaterial color="#151b35" metalness={0.9} roughness={0.18} wireframe /></mesh></Float>
  </>
}
export default function World({ compact = false }: { compact?: boolean }) {
  return <div className={`world-canvas ${compact ? 'world-compact' : ''}`} aria-hidden="true">
    <Canvas camera={{ position: [0, 0, 8], fov: 46 }} dpr={[1, 1.5]} gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}>
      <Suspense fallback={null}><Scene /></Suspense>
    </Canvas>
  </div>
}