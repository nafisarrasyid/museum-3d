import React, { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import { motion } from 'framer-motion'
import ArtifactModel from './ArtifactModel'
import { useLanguage } from '../i18n/LanguageContext'

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
}

const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
    },
}

export default function CollectionGallery({ museum, onSelectArtifact, onBack }) {
    const { t, getMuseumT } = useLanguage()
    const museumT = getMuseumT(museum)

    return (
        <motion.section
            className="w-full min-h-screen px-6 md:px-12 py-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="max-w-7xl mx-auto mb-8">
                <button
                    onClick={onBack}
                    className="flex items-center gap-2 text-[var(--color-cream-100)]/40 hover:text-[var(--color-cream-100)]/80 transition-colors duration-300 mb-6 cursor-pointer bg-transparent border-none text-sm"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
                    </svg>
                    <span className="tracking-wider uppercase text-xs">{t('gallery.backTo')} {museumT.shortName}</span>
                </button>

                <motion.div
                    className="text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <span className="text-xs tracking-[0.3em] uppercase font-light" style={{ color: museum.accent }}>
                        {museumT.subtitle}
                    </span>
                    <h2 className="font-[Outfit] text-[clamp(1.8rem,4vw,3rem)] font-bold text-[var(--color-cream-100)] mt-3 mb-3">
                        {t('gallery.title')}
                    </h2>
                    <p className="text-[var(--color-cream-100)]/40 text-sm max-w-lg mx-auto font-light">
                        {t('gallery.description')}
                    </p>
                </motion.div>
            </div>

            <motion.div
                className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {museumT.artifacts.map((artifact) => (
                    <motion.div
                        key={artifact.id}
                        className="group relative rounded-2xl overflow-hidden cursor-pointer glass transition-all duration-400 hover:shadow-[0_0_40px_rgba(201,168,76,0.08)]"
                        variants={itemVariants}
                        onClick={() => onSelectArtifact(artifact)}
                        whileHover={{ y: -5, scale: 1.02 }}
                    >
                        <div className="w-full h-56 relative bg-gradient-to-b from-[var(--color-dark-700)] to-[var(--color-dark-800)]">
                            <Suspense
                                fallback={
                                    <div className="w-full h-full flex items-center justify-center">
                                        <div className="w-6 h-6 border-2 border-[var(--color-cream-100)]/10 border-t-[var(--color-cream-100)]/40 rounded-full animate-spin" />
                                    </div>
                                }
                            >
                                <Canvas camera={{ position: [2, 1.5, 2], fov: 50 }} gl={{ antialias: true }}>
                                    <ambientLight intensity={0.5} />
                                    <directionalLight position={[5, 5, 5]} intensity={0.8} />
                                    <pointLight position={[-3, 3, -3]} intensity={0.3} color={museum.accent} />
                                    <ArtifactModel artifact={artifact} autoRotate={true} scale={0.8} />
                                    <Environment preset="studio" />
                                </Canvas>
                            </Suspense>

                            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-dark-900)] via-transparent to-transparent opacity-40" />
                            <div
                                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                                style={{ background: `radial-gradient(circle at center, ${museum.accent}10 0%, transparent 60%)` }}
                            />
                        </div>

                        <div className="p-5">
                            <h3 className="font-[Outfit] text-base font-semibold text-[var(--color-cream-100)] mb-1 group-hover:text-[var(--color-gold-500)] transition-colors duration-300">
                                {artifact.name}
                            </h3>
                            <p className="text-xs text-[var(--color-cream-100)]/35 line-clamp-2 font-light leading-relaxed">
                                {artifact.description}
                            </p>
                            <div className="flex items-center gap-2 mt-3">
                                <span
                                    className="text-[10px] tracking-[0.2em] uppercase font-medium transition-all duration-300 group-hover:tracking-[0.3em]"
                                    style={{ color: museum.accent }}
                                >
                                    {t('gallery.viewDetails')}
                                </span>
                            </div>
                        </div>

                        <div
                            className="absolute top-0 left-0 right-0 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                            style={{ background: `linear-gradient(90deg, transparent, ${museum.accent}, transparent)` }}
                        />
                    </motion.div>
                ))}
            </motion.div>
        </motion.section>
    )
}
