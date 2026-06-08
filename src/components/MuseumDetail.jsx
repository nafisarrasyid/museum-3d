import React from 'react'
import { motion } from 'framer-motion'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Stars, Float, ContactShadows } from '@react-three/drei'
import MuseumBuilding from './MuseumBuilding'
import { useLanguage } from '../i18n/LanguageContext'

export default function MuseumDetail({ museum, onExploreMore, onBack }) {
    const { t, getMuseumT } = useLanguage()
    const museumT = getMuseumT(museum)

    return (
        <motion.section
            className="w-full h-screen flex flex-col lg:flex-row overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
        >
            {/* Left Panel */}
            <motion.div
                className="w-full lg:w-[40%] flex flex-col justify-center px-8 md:px-12 py-8 lg:py-0 relative z-10 order-2 lg:order-1 overflow-y-auto"
                initial={{ opacity: 0, x: -60 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
                {/* Decorative vertical glow line */}
                <div className="absolute top-0 right-0 w-[1px] h-full bg-gradient-to-b from-transparent via-[var(--color-gold-500)]/20 to-transparent hidden lg:block" />

                <button
                    onClick={onBack}
                    className="flex items-center gap-2 text-[var(--color-cream-100)]/40 hover:text-[var(--color-cream-100)]/80 transition-colors duration-300 mb-8 cursor-pointer bg-transparent border-none text-sm"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
                    </svg>
                    <span className="tracking-wider uppercase text-xs">{t('museumDetail.back')}</span>
                </button>

                <motion.span
                    className="text-xs tracking-[0.3em] font-light mb-3 block"
                    style={{ color: museum.accent }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    {museumT.subtitle}
                </motion.span>

                <motion.h1
                    className="font-[Outfit] text-[clamp(2rem,4vw,3.2rem)] font-bold text-[var(--color-cream-100)] mb-2 leading-tight"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                >
                    {museumT.name}
                </motion.h1>

                <motion.p
                    className="text-sm font-light mb-6 italic"
                    style={{ color: `${museum.accent}aa` }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                >
                    {museumT.tagline}
                </motion.p>

                <motion.div
                    className="w-16 h-[1px] mb-4"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                    style={{ background: `linear-gradient(90deg, ${museum.accent}, transparent)`, transformOrigin: 'left' }}
                />

                <motion.p
                    className="text-[var(--color-cream-100)]/50 text-xs lg:text-sm leading-[1.8] mb-6 font-light max-w-lg line-clamp-[8] lg:line-clamp-none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.9 }}
                >
                    {museumT.history}
                </motion.p>

                <motion.button
                    className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-xl overflow-hidden cursor-pointer border-none text-sm font-medium tracking-wider uppercase transition-all duration-300"
                    style={{
                        background: `linear-gradient(135deg, ${museum.accent}20, ${museum.accent}05)`,
                        border: `1px solid ${museum.accent}40`,
                        color: museum.accent,
                    }}
                    onClick={onExploreMore}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.1 }}
                    whileHover={{ scale: 1.03, boxShadow: `0 0 30px ${museum.accent}20` }}
                    whileTap={{ scale: 0.98 }}
                >
                    <span>{t('museumDetail.viewCollection')}</span>
                    <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                </motion.button>

                <motion.div
                    className="flex gap-8 mt-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.3 }}
                >
                    <div>
                        <div className="text-2xl font-bold font-[Outfit]" style={{ color: museum.accent }}>
                            {museum.artifacts.length}
                        </div>
                        <div className="text-xs text-[var(--color-cream-100)]/30 tracking-wider uppercase">{t('museumDetail.artifacts')}</div>
                    </div>
                    <div>
                        <div className="text-2xl font-bold font-[Outfit]" style={{ color: museum.accent }}>360°</div>
                        <div className="text-xs text-[var(--color-cream-100)]/30 tracking-wider uppercase">{t('museumDetail.interactive')}</div>
                    </div>
                    <div>
                        <div className="text-2xl font-bold font-[Outfit]" style={{ color: museum.accent }}>3D</div>
                        <div className="text-xs text-[var(--color-cream-100)]/30 tracking-wider uppercase">{t('museumDetail.experience')}</div>
                    </div>
                </motion.div>
            </motion.div>

            {/* Right Panel - 3D */}
            <motion.div
                className="w-full lg:w-[60%] h-[40vh] lg:h-full relative order-1 lg:order-2 overflow-hidden bg-[var(--color-dark-800)] flex items-center justify-center shrink-0"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
            >
                <div className="absolute inset-0 z-0 opacity-10">
                    <img src={museum.image} alt="Background" className="w-full h-full object-cover blur-[20px] scale-110 opacity-60" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,var(--color-dark-800)_70%)]" />
                </div>

                <div className="absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-[var(--color-dark-900)] via-[var(--color-dark-900)]/60 to-transparent z-10 pointer-events-none hidden lg:block" />

                <div className="relative w-full h-[60vh] md:h-full z-10 cursor-grab active:cursor-grabbing">
                    <Canvas camera={{ position: [5, 5, 8], fov: 45 }}>
                        <ambientLight intensity={0.4} />
                        <directionalLight position={[10, 10, 5]} intensity={1.5} color={museum.accent} />
                        <directionalLight position={[-10, 5, -5]} intensity={0.5} color="#ffffff" />
                        <Stars radius={50} depth={50} count={1000} factor={4} saturation={0} fade speed={1} />
                        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
                            <MuseumBuilding museumId={museum.id} color={museum.accent} />
                        </Float>
                        <ContactShadows position={[0, -2, 0]} opacity={0.4} scale={20} blur={2} far={4.5} />
                        <OrbitControls enableZoom={true} autoRotate autoRotateSpeed={0.5} maxPolarAngle={Math.PI / 2 + 0.1} minPolarAngle={Math.PI / 6} />
                    </Canvas>
                </div>

                <div className="absolute bottom-8 right-8 z-20 pointer-events-none flex items-center gap-3 bg-black/30 px-4 py-2 rounded-full backdrop-blur-md border border-[var(--color-gold-500)]/10">
                    <span className="text-[10px] tracking-[0.2em] text-[var(--color-cream-100)]/50 uppercase font-light">{t('museumDetail.model3d')}</span>
                    <span className="relative flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: museum.accent }}></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5" style={{ backgroundColor: museum.accent }}></span>
                    </span>
                </div>
            </motion.div>
        </motion.section>
    )
}
