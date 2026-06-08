import React, { Suspense, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei'
import { motion, AnimatePresence } from 'framer-motion'
import ArtifactModel from './ArtifactModel'
import { useLanguage } from '../i18n/LanguageContext'

/* ─── Photo Lightbox ─── */
function Lightbox({ photo, onClose }) {
    return (
        <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-md cursor-pointer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
        >
            <motion.img
                src={photo}
                alt="Artifact photo"
                className="max-w-[90vw] max-h-[85vh] object-contain rounded-lg shadow-2xl"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.3 }}
            />
            <button
                className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-all duration-300 border-none cursor-pointer text-xl"
                onClick={onClose}
            >
                ✕
            </button>
        </motion.div>
    )
}

/* ─── Placeholder Photo Card ─── */
function PhotoCard({ photo, index, accent, onClick }) {
    const isPlaceholder = !photo

    return (
        <motion.div
            className="relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 + index * 0.1 }}
            whileHover={{ y: -4, scale: 1.02 }}
            onClick={isPlaceholder ? undefined : onClick}
        >
            {isPlaceholder ? (
                <div className="w-full h-full bg-gradient-to-br from-[var(--color-dark-700)] to-[var(--color-dark-800)] border border-dashed border-white/10 flex flex-col items-center justify-center gap-3 rounded-xl">
                    <svg className="w-10 h-10 text-white/15" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span className="text-[10px] text-white/20 tracking-wider uppercase">Photo {index + 1}</span>
                </div>
            ) : (
                <>
                    <img
                        src={photo}
                        alt={`Artifact photo ${index + 1}`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div
                        className="absolute bottom-3 right-3 w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{ background: `${accent}90` }}
                    >
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                        </svg>
                    </div>
                </>
            )}
        </motion.div>
    )
}

/* ─── Main Detail Page ─── */
export default function ArtifactDetail({ artifact, museum, onBack }) {
    const { t } = useLanguage()
    const [lightboxPhoto, setLightboxPhoto] = useState(null)

    // Photos array: use artifact.photos if available, pad to 6 slots
    const photos = artifact.photos || []
    const photoSlots = Array.from({ length: 3 }, (_, i) => photos[i] || null)

    return (
        <>
            <AnimatePresence>
                {lightboxPhoto && (
                    <Lightbox photo={lightboxPhoto} onClose={() => setLightboxPhoto(null)} />
                )}
            </AnimatePresence>

            <motion.section
                className="w-full min-h-screen"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
            >
                {/* ── Hero: 3D Viewer + Title ── */}
                <div className="relative w-full h-[70vh] lg:h-[80vh] overflow-hidden">
                    {/* 3D Canvas Background */}
                    <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-dark-800)] to-[var(--color-dark-900)]">
                        <Suspense
                            fallback={
                                <div className="w-full h-full flex items-center justify-center">
                                    <div className="w-10 h-10 border-2 border-[var(--color-gold-500)]/30 border-t-[var(--color-gold-500)] rounded-full animate-spin" />
                                </div>
                            }
                        >
                            <Canvas camera={{ position: [3, 2, 3], fov: 40 }} gl={{ antialias: true }} shadows>
                                <ambientLight intensity={0.4} />
                                <directionalLight position={[5, 8, 5]} intensity={1.2} castShadow />
                                <directionalLight position={[-5, 3, -3]} intensity={0.3} color={museum.accent} />
                                <spotLight position={[0, 10, 0]} intensity={0.8} angle={0.3} penumbra={0.5} color={museum.accent} castShadow />
                                <pointLight position={[3, 0, -3]} intensity={0.2} color="#ffffff" />
                                <ArtifactModel artifact={artifact} autoRotate={museum.id !== 'yunlin-puppet'} scale={1.3} />
                                <ContactShadows position={[0, -1.5, 0]} opacity={0.5} scale={8} blur={2.5} far={4} />
                                <Environment preset="studio" />
                                <OrbitControls
                                    enablePan={false}
                                    enableZoom={true}
                                    minDistance={2}
                                    maxDistance={8}
                                    autoRotate={false}
                                    {...(museum.id === 'yunlin-puppet'
                                        ? { minAzimuthAngle: -(Math.PI / 180) * 50, maxAzimuthAngle: (Math.PI / 180) * 50 }
                                        : {})}
                                    maxPolarAngle={Math.PI / 2 + 0.2}
                                />
                            </Canvas>
                        </Suspense>
                    </div>

                    {/* Gradient overlay at bottom */}
                    <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[var(--color-dark-900)] to-transparent pointer-events-none z-10" />

                    {/* Back button */}
                    <motion.button
                        onClick={onBack}
                        className="absolute top-6 left-6 z-20 flex items-center gap-2 px-4 py-2.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white/60 hover:text-white hover:bg-black/60 transition-all duration-300 cursor-pointer text-sm"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
                        </svg>
                        <span className="tracking-wider uppercase text-xs">{t('artifactDetail.backToGallery')}</span>
                    </motion.button>

                    {/* Controls hint */}
                    <div className="absolute bottom-6 right-6 z-20 flex items-center gap-3 bg-black/30 px-4 py-2 rounded-full backdrop-blur-md border border-white/5">
                        <span className="text-[10px] tracking-[0.2em] text-white/40 uppercase">{t('artifactDetail.dragToRotate')}</span>
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: museum.accent }} />
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5" style={{ backgroundColor: museum.accent }} />
                        </span>
                    </div>

                    {/* Title overlay at bottom */}
                    <div className="absolute bottom-12 left-0 right-0 z-20 px-6 md:px-12">
                        <div className="max-w-5xl mx-auto">
                            <motion.span
                                className="inline-block px-3 py-1 rounded-full text-[10px] tracking-[0.2em] uppercase font-medium mb-4"
                                style={{
                                    background: `${museum.accent}15`,
                                    color: museum.accent,
                                    border: `1px solid ${museum.accent}30`,
                                }}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                            >
                                {museum.shortName}
                            </motion.span>
                            <motion.h1
                                className="font-[Outfit] text-[clamp(2rem,5vw,3.5rem)] font-bold text-white leading-tight"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                            >
                                {artifact.name}
                            </motion.h1>
                        </div>
                    </div>
                </div>

                {/* ── Content Section ── */}
                <div className="relative z-10 px-6 md:px-12 pb-20 -mt-4">
                    <div className="max-w-5xl mx-auto">

                        {/* ── Description + Quick Facts ── */}
                        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16 mb-16">
                            {/* Description (3 cols) */}
                            <motion.div
                                className="lg:col-span-3"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.6 }}
                            >
                                <h2 className="text-xs tracking-[0.3em] uppercase font-medium mb-6" style={{ color: museum.accent }}>
                                    {t('artifactDetail.about')}
                                </h2>
                                <motion.div
                                    className="w-12 h-[1px] mb-6"
                                    initial={{ scaleX: 0 }}
                                    animate={{ scaleX: 1 }}
                                    transition={{ delay: 0.7, duration: 0.5 }}
                                    style={{ background: `linear-gradient(90deg, ${museum.accent}, transparent)`, transformOrigin: 'left' }}
                                />
                                <p className="text-white/55 text-sm leading-[2] font-light">
                                    {artifact.description}
                                </p>

                                {/* Extended description placeholder */}
                                {artifact.extendedDescription && (
                                    <p className="text-white/45 text-sm leading-[2] font-light mt-4">
                                        {artifact.extendedDescription}
                                    </p>
                                )}
                            </motion.div>

                            {/* Quick Facts (2 cols) */}
                            <motion.div
                                className="lg:col-span-2"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.7 }}
                            >
                                <h2 className="text-xs tracking-[0.3em] uppercase font-medium mb-6" style={{ color: museum.accent }}>
                                    {t('artifactDetail.quickFacts')}
                                </h2>
                                <div className="glass rounded-xl p-6 border border-white/5">
                                    {artifact.quickFacts.map((fact, i) => {
                                        const [label, value] = fact.split(': ')
                                        return (
                                            <motion.div
                                                key={i}
                                                className="flex justify-between items-center py-3 border-b border-white/5 last:border-b-0"
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: 0.8 + i * 0.08 }}
                                            >
                                                <span className="text-xs text-white/35 font-light">{label}</span>
                                                <span className="text-xs font-semibold" style={{ color: museum.accent }}>
                                                    {value}
                                                </span>
                                            </motion.div>
                                        )
                                    })}
                                </div>

                                {/* Material badge */}
                                <motion.div
                                    className="mt-4 flex items-center gap-3"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 1.1 }}
                                >
                                    <div
                                        className="w-5 h-5 rounded-full border border-white/10"
                                        style={{ backgroundColor: artifact.materialColor }}
                                    />
                                    <span className="text-xs text-white/40 capitalize">{artifact.materialType}</span>
                                </motion.div>
                            </motion.div>
                        </div>

                        {/* ── Photo Gallery Section ── */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.9 }}
                        >
                            <div className="flex items-center justify-between mb-8">
                                <div>
                                    <h2 className="text-xs tracking-[0.3em] uppercase font-medium mb-2" style={{ color: museum.accent }}>
                                        {t('artifactDetail.photoGallery')}
                                    </h2>
                                    <p className="text-white/30 text-xs font-light">
                                        {photos.length > 0
                                            ? t('artifactDetail.clickToEnlarge')
                                            : t('artifactDetail.photosComingSoon')
                                        }
                                    </p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-[10px] text-white/20 tracking-wider uppercase">
                                        {photos.length} / {photoSlots.length} {t('artifactDetail.photos')}
                                    </span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {photoSlots.map((photo, i) => (
                                    <PhotoCard
                                        key={i}
                                        photo={photo}
                                        index={i}
                                        accent={museum.accent}
                                        onClick={() => photo && setLightboxPhoto(photo)}
                                    />
                                ))}
                            </div>
                        </motion.div>

                    </div>
                </div>
            </motion.section>
        </>
    )
}
