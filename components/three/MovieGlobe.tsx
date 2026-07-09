'use client'

import React, { useRef, useMemo, useCallback } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, Stars } from '@react-three/drei'
import * as THREE from 'three'

/* ── Movie poster color palettes for procedural textures ── */
const posterPalettes = [
  { bg: '#1a0533', accent: '#e040fb', title: 'NEBULA' },
  { bg: '#0a1929', accent: '#00f5ff', title: 'HORIZON' },
  { bg: '#1b0000', accent: '#ff2d55', title: 'CRIMSON' },
  { bg: '#0d1f0d', accent: '#00e676', title: 'EXODUS' },
  { bg: '#1a1a2e', accent: '#6c63ff', title: 'COSMOS' },
  { bg: '#2d1b00', accent: '#ffd700', title: 'DYNASTY' },
  { bg: '#0a0a2e', accent: '#448aff', title: 'ABYSS' },
  { bg: '#2e0a1a', accent: '#ff6090', title: 'AURORA' },
  { bg: '#001a2e', accent: '#18ffff', title: 'PHANTOM' },
  { bg: '#1a0a2e', accent: '#b388ff', title: 'VOID' },
  { bg: '#0e2e1a', accent: '#76ff03', title: 'GENESIS' },
  { bg: '#2e1a0a', accent: '#ff9100', title: 'EMBER' },
  { bg: '#0a1a2e', accent: '#40c4ff', title: 'ARCTIC' },
  { bg: '#2e0a2e', accent: '#ea80fc', title: 'PRISM' },
  { bg: '#1a2e0a', accent: '#c6ff00', title: 'NEON' },
  { bg: '#0a0a0a', accent: '#ffffff', title: 'SHADOW' },
  { bg: '#1a0a00', accent: '#ff6e40', title: 'INFERNO' },
  { bg: '#001a1a', accent: '#64ffda', title: 'DEEP SEA' },
  { bg: '#1a001a', accent: '#f06292', title: 'ECLIPSE' },
  { bg: '#0a1a0a', accent: '#69f0ae', title: 'MATRIX' },
]

/* ── Create procedural poster textures ── */
function createPosterTexture(palette: typeof posterPalettes[0]): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 384
  const ctx = canvas.getContext('2d')!

  // Background gradient
  const grad = ctx.createLinearGradient(0, 0, 0, 384)
  grad.addColorStop(0, palette.bg)
  grad.addColorStop(1, '#000000')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 256, 384)

  // Decorative circle
  ctx.beginPath()
  ctx.arc(128, 150, 60, 0, Math.PI * 2)
  ctx.fillStyle = palette.accent + '20'
  ctx.fill()

  ctx.beginPath()
  ctx.arc(128, 150, 40, 0, Math.PI * 2)
  ctx.fillStyle = palette.accent + '40'
  ctx.fill()

  // Glow dot
  const glowGrad = ctx.createRadialGradient(128, 150, 0, 128, 150, 80)
  glowGrad.addColorStop(0, palette.accent + '60')
  glowGrad.addColorStop(1, 'transparent')
  ctx.fillStyle = glowGrad
  ctx.fillRect(48, 70, 160, 160)

  // Title text
  ctx.font = 'bold 24px Inter, Arial, sans-serif'
  ctx.fillStyle = '#ffffff'
  ctx.textAlign = 'center'
  ctx.fillText(palette.title, 128, 280)

  // Subtitle
  ctx.font = '12px Inter, Arial, sans-serif'
  ctx.fillStyle = palette.accent
  ctx.fillText('2025 • CINEMATIC', 128, 310)

  // Border accent line
  ctx.strokeStyle = palette.accent
  ctx.lineWidth = 2
  ctx.strokeRect(10, 10, 236, 364)

  // Small top bar
  ctx.fillStyle = palette.accent
  ctx.fillRect(80, 340, 96, 3)

  const texture = new THREE.CanvasTexture(canvas)
  texture.needsUpdate = true
  return texture
}

/* ── Floating poster card ── */
function FloatingPoster({
  index,
  total,
  radius,
}: {
  index: number
  total: number
  radius: number
}) {
  const meshRef = useRef<THREE.Mesh>(null)

  const { texture, orbitSpeed, orbitOffset, tiltAngle, yOffset } = useMemo(() => {
    const palette = posterPalettes[index % posterPalettes.length]
    return {
      texture: createPosterTexture(palette),
      orbitSpeed: 0.08 + Math.random() * 0.06,
      orbitOffset: (index / total) * Math.PI * 2 + Math.random() * 0.5,
      tiltAngle: (Math.random() - 0.5) * 0.6,
      yOffset: (Math.random() - 0.5) * radius * 1.2,
    }
  }, [index, total, radius])

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    const t = clock.getElapsedTime() * orbitSpeed + orbitOffset
    const r = radius + Math.sin(t * 0.5) * 0.5

    meshRef.current.position.x = Math.cos(t) * r
    meshRef.current.position.z = Math.sin(t) * r
    meshRef.current.position.y = yOffset + Math.sin(t * 0.7) * 0.5

    // Face outward
    meshRef.current.lookAt(0, meshRef.current.position.y, 0)
    meshRef.current.rotateY(Math.PI)
    meshRef.current.rotation.z = tiltAngle
  })

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[1.2, 1.8]} />
      <meshStandardMaterial
        map={texture}
        transparent
        opacity={0.85}
        side={THREE.DoubleSide}
        emissive="#111111"
        emissiveIntensity={0.2}
      />
    </mesh>
  )
}

/* ── Glowing core sphere ── */
function CoreSphere() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    meshRef.current.rotation.y = clock.getElapsedTime() * 0.1
    meshRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.05) * 0.1
  })

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[2.2, 3]} />
      <meshStandardMaterial
        color="#0a0a15"
        wireframe
        transparent
        opacity={0.15}
        emissive="#6c63ff"
        emissiveIntensity={0.3}
      />
    </mesh>
  )
}

/* ── Particle ring ── */
function ParticleRing({ radius, count, color }: { radius: number; count: number; color: string }) {
  const pointsRef = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2
      const r = radius + (Math.random() - 0.5) * 1.5
      const y = (Math.random() - 0.5) * 2
      arr[i * 3] = Math.cos(angle) * r
      arr[i * 3 + 1] = y
      arr[i * 3 + 2] = Math.sin(angle) * r
    }
    return arr
  }, [radius, count])

  useFrame(({ clock }) => {
    if (!pointsRef.current) return
    pointsRef.current.rotation.y = clock.getElapsedTime() * 0.03
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color={color}
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

/* ── Camera controller with mouse parallax ── */
function CameraController() {
  const { camera } = useThree()
  const mouseRef = useRef({ x: 0, y: 0 })
  const targetRef = useRef({ x: 0, y: 0 })

  React.useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      targetRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      targetRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useFrame(() => {
    mouseRef.current.x += (targetRef.current.x - mouseRef.current.x) * 0.03
    mouseRef.current.y += (targetRef.current.y - mouseRef.current.y) * 0.03

    camera.position.x = mouseRef.current.x * 2
    camera.position.y = mouseRef.current.y * 1.5 + 1
    camera.lookAt(0, 0, 0)
  })

  return null
}

/* ── Main Globe Scene ── */
function GlobeScene() {
  const posterCount = 20
  const groupRef = useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.05
    }
  })

  return (
    <>
      {/* Environment */}
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={0.5} color="#ffffff" />
      <pointLight position={[-3, 3, -3]} intensity={1} color="#6c63ff" distance={20} />
      <pointLight position={[3, -2, 3]} intensity={0.8} color="#00f5ff" distance={20} />
      <pointLight position={[0, 4, 0]} intensity={0.5} color="#ff2d55" distance={15} />

      {/* Stars background */}
      <Stars radius={50} depth={80} count={3000} factor={4} saturation={0.5} fade speed={0.5} />

      {/* Core globe */}
      <CoreSphere />

      {/* Floating poster cards */}
      <group ref={groupRef}>
        {Array.from({ length: posterCount }).map((_, i) => (
          <FloatingPoster key={i} index={i} total={posterCount} radius={5} />
        ))}
      </group>

      {/* Particle rings */}
      <ParticleRing radius={7} count={300} color="#6c63ff" />
      <ParticleRing radius={9} count={200} color="#00f5ff" />
      <ParticleRing radius={4} count={150} color="#ff2d55" />

      {/* Orbital rings */}
      <Float speed={0.5} rotationIntensity={0.2}>
        <mesh rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[6, 0.015, 16, 100]} />
          <meshStandardMaterial color="#6c63ff" transparent opacity={0.3} emissive="#6c63ff" emissiveIntensity={1} />
        </mesh>
      </Float>
      <Float speed={0.3} rotationIntensity={0.15}>
        <mesh rotation={[Math.PI / 5, Math.PI / 4, 0]}>
          <torusGeometry args={[8, 0.01, 16, 100]} />
          <meshStandardMaterial color="#00f5ff" transparent opacity={0.2} emissive="#00f5ff" emissiveIntensity={1} />
        </mesh>
      </Float>

      {/* Camera */}
      <CameraController />
    </>
  )
}

/* ── Exported Canvas Component ── */
export default function MovieGlobe() {
  return (
    <div className="canvas-container">
      <Canvas
        camera={{ position: [0, 1, 12], fov: 55, near: 0.1, far: 100 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        style={{ background: 'transparent' }}
      >
        <GlobeScene />
      </Canvas>
    </div>
  )
}
