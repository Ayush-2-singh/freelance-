'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useRef, useMemo, useEffect, useState, Suspense } from 'react'
import * as THREE from 'three'

/* ---------- Particle Universe ---------- */
function Particles({ count = 6000, scrollRef, mouseRef }) {
  const points = useRef()
  const { positions, colors, sizes } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      // Spread particles in a deep cylindrical volume along Z so camera flies through
      const r = Math.pow(Math.random(), 0.6) * 28 + 2
      const theta = Math.random() * Math.PI * 2
      positions[i * 3] = Math.cos(theta) * r
      positions[i * 3 + 1] = (Math.random() - 0.5) * 40
      positions[i * 3 + 2] = (Math.random() - 0.5) * 200

      const t = Math.random()
      // Blue -> Purple palette
      const c1 = new THREE.Color('#60a5fa')
      const c2 = new THREE.Color('#a78bfa')
      const c3 = new THREE.Color('#ffffff')
      const col = t < 0.5 ? c1.clone().lerp(c2, t * 2) : c2.clone().lerp(c3, (t - 0.5) * 2)
      colors[i * 3] = col.r
      colors[i * 3 + 1] = col.g
      colors[i * 3 + 2] = col.b
      sizes[i] = Math.random() * 1.6 + 0.4
    }
    return { positions, colors, sizes }
  }, [count])

  useFrame((state, delta) => {
    if (!points.current) return
    const t = state.clock.elapsedTime
    points.current.rotation.y = t * 0.02
    points.current.rotation.x = (mouseRef.current?.y || 0) * 0.05
    points.current.rotation.z = (mouseRef.current?.x || 0) * 0.02
    // Subtle parallax based on mouse
    points.current.position.x = (mouseRef.current?.x || 0) * 0.6
    points.current.position.y = -(mouseRef.current?.y || 0) * 0.6
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={colors.length / 3} array={colors} itemSize={3} />
        <bufferAttribute attach="attributes-size" count={sizes.length} array={sizes} itemSize={1} />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.95}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

/* ---------- Floating Glow Orbs ---------- */
function GlowOrb({ position, color, scale = 1, speed = 1 }) {
  const ref = useRef()
  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime * speed
    ref.current.position.y = position[1] + Math.sin(t) * 0.6
    ref.current.position.x = position[0] + Math.cos(t * 0.7) * 0.4
    const s = scale * (1 + Math.sin(t * 1.2) * 0.05)
    ref.current.scale.set(s, s, s)
  })
  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshBasicMaterial color={color} transparent opacity={0.18} />
    </mesh>
  )
}

/* ---------- Big central portal orb (for transitions) ---------- */
function PortalOrb({ zPos, color }) {
  const ref = useRef()
  useFrame((s) => {
    if (!ref.current) return
    const t = s.clock.elapsedTime
    ref.current.rotation.y = t * 0.3
    ref.current.rotation.x = t * 0.15
  })
  return (
    <group position={[0, 0, zPos]}>
      <mesh ref={ref}>
        <icosahedronGeometry args={[3.2, 1]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.25} />
      </mesh>
      <mesh>
        <sphereGeometry args={[2.4, 48, 48]} />
        <meshBasicMaterial color={color} transparent opacity={0.12} />
      </mesh>
    </group>
  )
}

/* ---------- Tunnel rings (between sections) ---------- */
function Tunnel({ zStart, count = 20, color = '#8b5cf6' }) {
  return (
    <group>
      {Array.from({ length: count }).map((_, i) => (
        <mesh key={i} position={[0, 0, zStart - i * 4]} rotation={[0, 0, (i * Math.PI) / 10]}>
          <torusGeometry args={[6 + (i % 3) * 0.4, 0.04, 16, 64]} />
          <meshBasicMaterial color={color} transparent opacity={0.4 - i * 0.015} />
        </mesh>
      ))}
    </group>
  )
}

/* ---------- Camera Controller (scroll-driven) ---------- */
function CameraRig({ scrollRef, mouseRef }) {
  const { camera } = useThree()
  useFrame(() => {
    const p = scrollRef.current || 0 // 0..1 of total scroll
    // Travel along -Z through universe
    const targetZ = 10 - p * 80
    camera.position.z += (targetZ - camera.position.z) * 0.08

    // Slight side movement to feel cinematic
    const targetX = Math.sin(p * Math.PI * 2) * 1.4 + (mouseRef.current?.x || 0) * 0.6
    const targetY = Math.cos(p * Math.PI * 1.5) * 0.8 - (mouseRef.current?.y || 0) * 0.4
    camera.position.x += (targetX - camera.position.x) * 0.06
    camera.position.y += (targetY - camera.position.y) * 0.06

    camera.lookAt(0, 0, targetZ - 10)
  })
  return null
}

/* ---------- Main Exported Scene ---------- */
export default function Scene3D() {
  const scrollRef = useRef(0)
  const mouseRef = useRef({ x: 0, y: 0 })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      scrollRef.current = max > 0 ? window.scrollY / max : 0
    }
    const onMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouseRef.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('mousemove', onMove, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  if (!mounted) return null

  return (
    <div className="fixed inset-0 -z-0 pointer-events-none">
      <Canvas
        dpr={[1, 1.6]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        camera={{ position: [0, 0, 10], fov: 65, near: 0.1, far: 300 }}
      >
        <color attach="background" args={[0, 0, 0]} />
        <fog attach="fog" args={['#000010', 20, 90]} />
        <ambientLight intensity={0.4} />
        <Suspense fallback={null}>
          <Particles count={5500} scrollRef={scrollRef} mouseRef={mouseRef} />
          {/* Floating orbs scattered through space */}
          <GlowOrb position={[-4, 2, -5]} color="#8b5cf6" scale={1.2} speed={0.6} />
          <GlowOrb position={[5, -2, -15]} color="#3b82f6" scale={1.5} speed={0.4} />
          <GlowOrb position={[-6, -3, -28]} color="#a78bfa" scale={1.8} speed={0.5} />
          <GlowOrb position={[4, 3, -42]} color="#60a5fa" scale={2.0} speed={0.3} />
          <GlowOrb position={[-3, 1, -58]} color="#c4b5fd" scale={1.4} speed={0.45} />
          {/* Portal orbs at section transitions */}
          <PortalOrb zPos={-20} color="#8b5cf6" />
          <PortalOrb zPos={-50} color="#3b82f6" />
          {/* Tunnel rings */}
          <Tunnel zStart={-30} color="#8b5cf6" />
          <Tunnel zStart={-60} color="#60a5fa" />
          <CameraRig scrollRef={scrollRef} mouseRef={mouseRef} />
        </Suspense>
      </Canvas>
      {/* Subtle vignette */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.7) 100%)'
      }} />
    </div>
  )
}
