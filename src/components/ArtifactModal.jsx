import React, { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment } from '@react-three/drei'
import { motion, AnimatePresence } from 'framer-motion'
import ArtifactModel from './ArtifactModel'

export default function ArtifactModal({ artifact, museum, onClose }) {
    if (!artifact) return null

    return (
        <AnimatePresence>
            <motion.div
                className="fixed inset-0 z-50 flex items-center justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
            >
                {/* Backdrop */}
                <motion.div
                    className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                    onClick={onClose}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                />

                {/* Modal Content */}
                <motion.div
                    className="relative z-10 w-[95vw] max-w-6xl h-[90vh] max-h-[800px] rounded-2xl overflow-hidden glass flex flex-col lg:flex-row"
                    initial={{ opacity: 0, scale: 0.9, y: 30 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 30 }}
                    transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Close button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full glass flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all duration-300 cursor-pointer border-none text-lg"
                    >
                        ✕
                    </button>

                    {/* 3D Viewer (Left/Top on mobile) */}
                    <div className="w-full lg:w-[55%] h-[40vh] lg:h-full relative bg-gradient-to-br from-[var(--color-dark-700)] to-[var(--color-dark-900)]">
                        <Suspense
                            fallback={
                                <div className="w-full h-full flex items-center justify-center">
                                    <div className="flex flex-col items-center gap-3">
                                        <div className="w-10 h-10 border-2 border-[var(--color-gold-500)]/30 border-t-[var(--color-gold-500)] rounded-full animate-spin" />
                                        <span className="text-xs text-white/40">Loading artifact...</span>
                                    </div>
                                </div>
                            }
                        >
                            <Canvas camera={{ position: [2.5, 1.5, 2.5], fov: 45 }} gl={{ antialias: true }}>
                                <ambientLight intensity={0.5} />
                                <directionalLight position={[5, 8, 5]} intensity={1} castShadow />
                                <directionalLight position={[-3, 5, -3]} intensity={0.3} color={museum.accent} />
                                <spotLight position={[0, 8, 0]} intensity={0.6} angle={0.4} penumbra={0.5} color={museum.accent} />
                                <ArtifactModel artifact={artifact} autoRotate={true} scale={1.2} />
                                <Environment preset="studio" />
                                <OrbitControls
                                    enablePan={false}
                                    enableZoom={true}
                                    minDistance={1.5}
                                    maxDistance={6}
                                    autoRotate={false}
                                    minAzimuthAngle={-Math.PI / 2}
                                    maxAzimuthAngle={Math.PI / 2}
                                />
                                {/* Floor reflection */}
                                <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.5, 0]}>
                                    <planeGeometry args={[10, 10]} />
                                    <meshStandardMaterial color="#0a0a12" roughness={0.8} metalness={0.2} />
                                </mesh>
                            </Canvas>
                        </Suspense>

                        {/* Controls hint */}
                        <div className="absolute bottom-4 left-4 text-[10px] text-white/30 tracking-wider uppercase">
                            Drag to rotate • Scroll to zoom
                        </div>
                    </div>

                    {/* Info Panel (Right/Bottom on mobile) */}
                    <div className="w-full lg:w-[45%] h-auto lg:h-full overflow-y-auto p-8 md:p-10 flex flex-col">
                        {/* Category badge */}
                        <div className="mb-4">
                            <span
                                className="inline-block px-3 py-1 rounded-full text-[10px] tracking-[0.2em] uppercase font-medium"
                                style={{
                                    background: `${museum.accent}15`,
                                    color: museum.accent,
                                    border: `1px solid ${museum.accent}30`,
                                }}
                            >
                                {museum.shortName}
                            </span>
                        </div>

                        {/* Artifact name */}
                        <motion.h2
                            className="font-[Outfit] text-2xl md:text-3xl font-bold text-white mb-4 leading-tight"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            {artifact.name}
                        </motion.h2>

                        {/* Divider */}
                        <motion.div
                            className="w-12 h-[1px] mb-6"
                            style={{ background: museum.accent }}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ delay: 0.4, duration: 0.5 }}
                        />

                        {/* Description */}
                        <motion.p
                            className="text-white/50 text-sm leading-[1.9] mb-8 font-light"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                        >
                            {artifact.description}
                        </motion.p>

                        {/* Quick Facts */}
                        <motion.div
                            className="mt-auto"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                        >
                            <h4 className="text-xs tracking-[0.2em] uppercase font-medium text-white/60 mb-4">
                                Quick Facts
                            </h4>
                            <div className="grid grid-cols-1 gap-3">
                                {artifact.quickFacts.map((fact, i) => {
                                    const [label, value] = fact.split(': ')
                                    return (
                                        <motion.div
                                            key={i}
                                            className="flex justify-between items-center py-2 border-b border-white/5"
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.7 + i * 0.08 }}
                                        >
                                            <span className="text-xs text-white/35 font-light">{label}</span>
                                            <span className="text-xs font-medium" style={{ color: museum.accent }}>
                                                {value}
                                            </span>
                                        </motion.div>
                                    )
                                })}
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    )
}
