import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Stars, Float, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useLanguage } from '../i18n/LanguageContext'

/* ─── Mouse-tracking camera rig ─── */
function CameraRig({ mouse }) {
    const { camera } = useThree()
    useFrame(() => {
        camera.position.x += (mouse.current.x * 2 - camera.position.x) * 0.02
        camera.position.y += (mouse.current.y * 1.5 - camera.position.y) * 0.02
        camera.lookAt(0, 0, 0)
    })
    return null
}

/* ─── Floating 3D geometric shapes ─── */
function FloatingGeometries() {
    const groupRef = useRef()

    useFrame((state) => {
        if (!groupRef.current) return
        groupRef.current.rotation.y = state.clock.elapsedTime * 0.05
    })

    return (
        <group ref={groupRef}>
            {/* Central glowing toroid */}
            <Float speed={1.5} rotationIntensity={0.8} floatIntensity={1.2} position={[0, 0, -2]}>
                <mesh>
                    <torusGeometry args={[2.5, 0.04, 16, 100]} />
                    <meshBasicMaterial color="#f0c040" transparent opacity={0.3} />
                </mesh>
            </Float>

            {/* Inner ring */}
            <Float speed={2} rotationIntensity={1.2} floatIntensity={0.8} position={[0, 0, -1]}>
                <mesh rotation={[Math.PI / 3, 0, 0]}>
                    <torusGeometry args={[1.8, 0.02, 16, 80]} />
                    <meshBasicMaterial color="#2dd4bf" transparent opacity={0.25} />
                </mesh>
            </Float>

            {/* Orbiting icosahedron */}
            <Float speed={3} rotationIntensity={2} floatIntensity={1} position={[4, 1.5, -3]}>
                <mesh scale={0.4}>
                    <icosahedronGeometry args={[1, 0]} />
                    <MeshDistortMaterial color="#3b9eda" transparent opacity={0.2} wireframe distort={0.3} speed={2} />
                </mesh>
            </Float>

            {/* Orbiting octahedron */}
            <Float speed={2.5} rotationIntensity={1.5} floatIntensity={1.5} position={[-4, -1, -4]}>
                <mesh scale={0.35}>
                    <octahedronGeometry args={[1, 0]} />
                    <MeshDistortMaterial color="#a78bfa" transparent opacity={0.2} wireframe distort={0.2} speed={1.5} />
                </mesh>
            </Float>

            {/* Small floating diamonds scattered */}
            {[...Array(8)].map((_, i) => {
                const angle = (i / 8) * Math.PI * 2
                const radius = 5 + Math.random() * 2
                return (
                    <Float
                        key={i}
                        speed={1 + Math.random() * 2}
                        rotationIntensity={2}
                        floatIntensity={1}
                        position={[
                            Math.cos(angle) * radius,
                            (Math.random() - 0.5) * 4,
                            -5 - Math.random() * 3
                        ]}
                    >
                        <mesh scale={0.08 + Math.random() * 0.08}>
                            <octahedronGeometry args={[1, 0]} />
                            <meshBasicMaterial color={['#f0c040', '#3b9eda', '#2dd4bf', '#a78bfa'][i % 4]} transparent opacity={0.25 + Math.random() * 0.15} />
                        </mesh>
                    </Float>
                )
            })}
        </group>
    )
}

/* ─── Hero 3D Scene ─── */
function HeroScene({ mouse }) {
    return (
        <>
            <CameraRig mouse={mouse} />
            <Stars radius={80} depth={60} count={2000} factor={3} saturation={0} fade speed={0.5} />
            <FloatingGeometries />
            <ambientLight intensity={0.3} />
            <pointLight position={[5, 5, 5]} intensity={0.6} color="#f0c040" />
            <pointLight position={[-5, -3, 3]} intensity={0.2} color="#3b9eda" />
        </>
    )
}

/* ─── Year Counter Component ─── */
function YearCounter() {
    const [year, setYear] = useState(1990)
    const [done, setDone] = useState(false)
    const rafRef = useRef(null)
    const timeoutRef = useRef(null)
    const [cycleKey, setCycleKey] = useState(0)

    useEffect(() => {
        const startYear = 1990
        const endYear = 2026
        const duration = 3000
        let startTime = null

        function animate(currentTime) {
            if (!startTime) startTime = currentTime
            const elapsed = currentTime - startTime
            const progress = Math.min(elapsed / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            const currentYear = Math.round(startYear + (endYear - startYear) * eased)
            setYear(currentYear)

            if (progress < 1) {
                rafRef.current = requestAnimationFrame(animate)
            } else {
                setDone(true)
                timeoutRef.current = setTimeout(() => {
                    setDone(false)
                    setYear(1990)
                    setCycleKey((k) => k + 1)
                }, 5000)
            }
        }

        const timeout = setTimeout(() => {
            startTime = null
            rafRef.current = requestAnimationFrame(animate)
        }, 800)

        return () => {
            clearTimeout(timeout)
            if (timeoutRef.current) clearTimeout(timeoutRef.current)
            if (rafRef.current) cancelAnimationFrame(rafRef.current)
        }
    }, [cycleKey])

    return (
        <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
        >
            <h1
                className={`font-[Outfit] font-black text-[clamp(5rem,15vw,12rem)] leading-none tracking-[-0.02em] text-[var(--color-cream-100)] transition-all duration-500 ${done ? 'year-glow' : ''}`}
                style={{
                    textShadow: done
                        ? '0 0 30px rgba(240,192,64,0.5), 0 0 60px rgba(59,158,218,0.2)'
                        : '0 0 10px rgba(240,192,64,0.15)',
                }}
            >
                {year}
            </h1>
        </motion.div>
    )
}

/* ─── Animated stat counters ─── */
function AnimatedStat({ value, label, delay }) {
    return (
        <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay }}
        >
            <div className="text-2xl md:text-3xl font-bold font-[Outfit] text-[var(--color-gold-500)]">{value}</div>
            <div className="text-[10px] tracking-[0.2em] uppercase text-[var(--color-cream-100)]/30 mt-1">{label}</div>
        </motion.div>
    )
}

/* ─── Hero Section ─── */
export default function HeroSection({ onScrollToMuseums }) {
    const { t } = useLanguage()
    const sectionRef = useRef(null)
    const mouse = useRef({ x: 0, y: 0 })

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start start', 'end start']
    })
    const yParallax = useTransform(scrollYProgress, [0, 1], [0, 150])
    const opacityFade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

    const handleMouseMove = useCallback((e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        mouse.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2
        mouse.current.y = -((e.clientY - rect.top) / rect.height - 0.5) * 2
    }, [])

    return (
        <section
            ref={sectionRef}
            id="hero"
            className="relative w-full h-screen flex items-center justify-center overflow-hidden"
            onMouseMove={handleMouseMove}
        >
            {/* Background image with parallax */}
            <motion.img
                src="/images/homepage (2).png"
                alt="Taiwan Cultural Heritage Hero Image"
                className="absolute inset-0 w-full h-full object-cover object-center z-0"
                style={{ y: yParallax }}
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 2, ease: 'easeOut' }}
            />

            {/* 3D Scene overlay */}
            <div className="absolute inset-0 z-[1]">
                <Canvas
                    camera={{ position: [0, 0, 8], fov: 55 }}
                    gl={{ antialias: true, alpha: true }}
                    dpr={[1, 2]}
                >
                    <HeroScene mouse={mouse} />
                </Canvas>
            </div>

            {/* Gradient overlays */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0e1028]/70 via-[#12142e]/30 to-[#1a1245]/95 z-[2]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(14,16,40,0.6)_70%)] z-[2]" />

            {/* Corner decorations — animated */}
            <motion.div className="absolute top-8 left-8 z-10 corner-pulse"
                initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 0.25, scale: 1 }} transition={{ duration: 1, delay: 0.5 }}>
                <div className="w-16 h-16 border-l-2 border-t-2 border-[var(--color-gold-500)]/40" />
            </motion.div>
            <motion.div className="absolute top-8 right-8 z-10 corner-pulse" style={{ animationDelay: '1s' }}
                initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 0.25, scale: 1 }} transition={{ duration: 1, delay: 0.7 }}>
                <div className="w-16 h-16 border-r-2 border-t-2 border-[var(--color-gold-500)]/40" />
            </motion.div>
            <motion.div className="absolute bottom-8 left-8 z-10 corner-pulse" style={{ animationDelay: '2s' }}
                initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 0.25, scale: 1 }} transition={{ duration: 1, delay: 0.9 }}>
                <div className="w-16 h-16 border-l-2 border-b-2 border-[var(--color-gold-500)]/40" />
            </motion.div>
            <motion.div className="absolute bottom-8 right-8 z-10 corner-pulse" style={{ animationDelay: '3s' }}
                initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 0.25, scale: 1 }} transition={{ duration: 1, delay: 1.1 }}>
                <div className="w-16 h-16 border-r-2 border-b-2 border-[var(--color-gold-500)]/40" />
            </motion.div>

            {/* Content */}
            <motion.div className="relative z-10 text-center flex flex-col items-center gap-4 px-4" style={{ opacity: opacityFade }}>
                <motion.div
                    className="flex items-center gap-3 px-5 py-2 rounded-full glass"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                >
                    <span className="text-lg">🏛️</span>
                    <span className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--color-cream-100)]/60 font-[Inter]">
                        {t('hero.badge')}
                    </span>
                </motion.div>

                <YearCounter />

                <motion.div
                    className="flex items-center gap-4 text-[var(--color-gold-500)] text-sm tracking-[0.3em] font-light"
                    initial={{ opacity: 0, scaleX: 0 }}
                    animate={{ opacity: 1, scaleX: 1 }}
                    transition={{ duration: 1, delay: 1.5 }}
                >
                    <span className="w-16 h-[1px] bg-gradient-to-r from-transparent to-[var(--color-gold-500)]/60" />
                    <span className="text-xs">◆</span>
                    <span className="w-16 h-[1px] bg-gradient-to-l from-transparent to-[var(--color-gold-500)]/60" />
                </motion.div>

                <motion.h2
                    className="font-[Cormorant_Garamond] text-[clamp(1.2rem,3vw,2rem)] font-medium text-[var(--color-cream-100)] tracking-[0.15em] max-w-2xl leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 2 }}
                >
                    {t('hero.subtitle')}
                </motion.h2>

                <motion.p
                    className="text-sm md:text-base text-[var(--color-cream-100)]/60 max-w-md tracking-wide font-normal"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 2.5 }}
                >
                    {t('hero.description')}
                </motion.p>

                {/* Stats row */}
                <motion.div
                    className="flex items-center gap-8 md:gap-12 mt-4 glass rounded-2xl px-8 py-4 breathe"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 2.8 }}
                >
                    <AnimatedStat value="2" label="Museums" delay={3.0} />
                    <div className="w-[1px] h-8 bg-[var(--color-cream-100)]/10" />
                    <AnimatedStat value="18" label="Artifacts" delay={3.1} />
                    <div className="w-[1px] h-8 bg-[var(--color-cream-100)]/10" />
                    <AnimatedStat value="3D" label="Interactive" delay={3.2} />
                </motion.div>

                <motion.button
                    className="mt-4 flex flex-col items-center gap-2 cursor-pointer bg-transparent border-none text-[var(--color-cream-100)]/50 hover:text-[var(--color-cream-100)]/80 transition-all duration-300 hover:drop-shadow-[0_0_12px_rgba(240,192,64,0.4)]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 3.4 }}
                    onClick={onScrollToMuseums}
                >
                    <span className="text-xs tracking-[0.25em] uppercase font-light">{t('hero.cta')}</span>
                    <svg className="w-5 h-5 scroll-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
                    </svg>
                </motion.button>
            </motion.div>
        </section>
    )
}
