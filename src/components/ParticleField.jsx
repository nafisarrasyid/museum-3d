import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function Particles({ count = 80 }) {
    const mesh = useRef()
    const dummy = useMemo(() => new THREE.Object3D(), [])

    const particles = useMemo(() => {
        const temp = []
        for (let i = 0; i < count; i++) {
            temp.push({
                x: (Math.random() - 0.5) * 60,
                y: (Math.random() - 0.5) * 120,
                z: (Math.random() - 0.5) * 20 - 10,
                speed: 0.002 + Math.random() * 0.008,
                offset: Math.random() * Math.PI * 2,
                scale: 0.008 + Math.random() * 0.03,
                brightness: 0.05 + Math.random() * 0.1,
            })
        }
        return temp
    }, [count])

    useFrame((state) => {
        if (!mesh.current) return
        const t = state.clock.elapsedTime
        particles.forEach((p, i) => {
            dummy.position.set(
                p.x + Math.sin(t * p.speed + p.offset) * 2,
                p.y + Math.cos(t * p.speed * 0.8 + p.offset) * 1.5,
                p.z
            )
            const pulse = 1 + Math.sin(t * 0.5 + p.offset) * 0.3
            dummy.scale.setScalar(p.scale * pulse)
            dummy.updateMatrix()
            mesh.current.setMatrixAt(i, dummy.matrix)
        })
        mesh.current.instanceMatrix.needsUpdate = true
    })

    return (
        <instancedMesh ref={mesh} args={[null, null, count]}>
            <sphereGeometry args={[1, 8, 8]} />
            <meshBasicMaterial color="#f0c040" transparent opacity={0.15} />
        </instancedMesh>
    )
}

/* Floating connecting lines between random points */
function ConnectionLines({ count = 12 }) {
    const linesRef = useRef()

    const points = useMemo(() => {
        const pts = []
        for (let i = 0; i < count * 2; i++) {
            pts.push(
                (Math.random() - 0.5) * 50,
                (Math.random() - 0.5) * 100,
                (Math.random() - 0.5) * 15 - 10
            )
        }
        return new Float32Array(pts)
    }, [count])

    useFrame((state) => {
        if (!linesRef.current) return
        const t = state.clock.elapsedTime
        linesRef.current.material.opacity = 0.03 + Math.sin(t * 0.3) * 0.015
    })

    return (
        <lineSegments ref={linesRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    array={points}
                    count={count * 2}
                    itemSize={3}
                />
            </bufferGeometry>
            <lineBasicMaterial color="#3b9eda" transparent opacity={0.04} />
        </lineSegments>
    )
}

export default function ParticleField() {
    return (
        <>
            {/* Grid overlay */}
            <div className="fixed inset-0 pointer-events-none grid-overlay" style={{ zIndex: 0 }} />

            {/* 3D Particles */}
            <div
                className="fixed inset-0 pointer-events-none"
                style={{ zIndex: 0 }}
            >
                <Canvas
                    camera={{ position: [0, 0, 30], fov: 60 }}
                    gl={{ antialias: false, alpha: true }}
                    style={{ width: '100%', height: '100%' }}
                    dpr={[1, 1.5]}
                >
                    <Particles />
                    <ConnectionLines />
                </Canvas>
            </div>

            {/* Scan line */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
                <div
                    className="w-full h-[2px] opacity-[0.03]"
                    style={{
                        background: 'linear-gradient(90deg, transparent, var(--color-gold-500), transparent)',
                        animation: 'scanLine 12s linear infinite',
                    }}
                />
            </div>
        </>
    )
}
