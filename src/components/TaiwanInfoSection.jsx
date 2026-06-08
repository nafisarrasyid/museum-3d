import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useLanguage } from '../i18n/LanguageContext'

/* ─── Highlighted text helper ─── */
function HighlightedText({ text }) {
    const parts = text.split(/<highlight>(.*?)<\/highlight>/)
    return parts.map((part, i) =>
        i % 2 === 1
            ? <span key={i} className="text-[var(--color-gold-500)] font-medium">{part}</span>
            : <React.Fragment key={i}>{part}</React.Fragment>
    )
}

/* ─── Main Section ─── */
export default function TaiwanInfoSection() {
    const { t } = useLanguage()
    const sectionRef = useRef(null)

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start end', 'end start'],
    })
    const imgY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])

    const facts = [
        { label: t('taiwanInfo.factCapital'), value: t('taiwanInfo.factCapitalVal'), icon: '🏛' },
        { label: t('taiwanInfo.factPopulation'), value: t('taiwanInfo.factPopulationVal'), icon: '👥' },
        { label: t('taiwanInfo.factArea'), value: t('taiwanInfo.factAreaVal'), icon: '🗺' },
        { label: t('taiwanInfo.factMuseums'), value: t('taiwanInfo.factMuseumsVal'), icon: '🏯' },
    ]

    return (
        <section ref={sectionRef} className="relative py-10 md:py-16 px-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    className="text-center mb-8"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-xs tracking-[0.3em] uppercase text-[var(--color-cream-100)]/40 font-[Inter] font-light">
                        {t('taiwanInfo.sectionLabel')}
                    </span>
                    <h2 className="font-[Outfit] text-[clamp(2rem,5vw,3.5rem)] font-bold text-[var(--color-cream-100)] mt-3 mb-3">
                        {t('taiwanInfo.title')}
                    </h2>
                    <div className="flex items-center justify-center gap-3 text-[var(--color-gold-500)]/50 text-sm">
                        <span className="w-8 h-[1px] bg-[var(--color-gold-500)]/30" />
                        <span>◆</span>
                        <span className="w-8 h-[1px] bg-[var(--color-gold-500)]/30" />
                    </div>
                </motion.div>

                {/* Hero Image with overlay */}
                <motion.div
                    className="relative w-full rounded-2xl overflow-hidden mb-10"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <div className="relative w-full h-[50vh] md:h-[60vh] overflow-hidden rounded-2xl border border-white/5">
                        {/* Parallax image */}
                        <motion.img
                            src="/images/taiwan.webp"
                            alt="Taiwan"
                            className="absolute inset-0 w-full h-[120%] object-cover"
                            style={{ y: imgY }}
                        />

                        {/* Animated shimmer sweep across image */}
                        <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
                            <div className="absolute inset-0 w-[200%] -translate-x-full"
                                style={{
                                    background: 'linear-gradient(105deg, transparent 40%, rgba(240,192,64,0.04) 45%, rgba(59,158,218,0.06) 50%, rgba(240,192,64,0.04) 55%, transparent 60%)',
                                    animation: 'shimmerSlide 8s ease-in-out infinite',
                                }}
                            />
                        </div>

                        {/* Heavy gradient overlays for text readability */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0e1028] via-[#12142e]/70 to-[#1a1245]/20" />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#0e1028]/90 via-[#12142e]/40 to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 h-[70%] bg-gradient-to-t from-[#0e1028] to-transparent" />

                        {/* Top label */}
                        <div className="absolute top-5 left-6 z-10 flex items-center gap-3">
                            <img src="/images/taiwanflag.png" alt="Taiwan Flag" className="w-7 h-auto rounded-sm border border-white/20 shadow-lg" />
                            <span className="text-[10px] text-white/70 tracking-[0.2em] uppercase font-light drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">
                                Republic of China (Taiwan)
                            </span>
                        </div>

                        {/* Content overlay - bottom left */}
                        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 z-10">
                            <div className="max-w-2xl">
                                <motion.p
                                    className="text-base md:text-lg text-[var(--color-cream-100)] font-light leading-relaxed mb-6 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.4, duration: 0.8 }}
                                >
                                    <HighlightedText text={t('taiwanInfo.desc1')} />
                                </motion.p>

                                <motion.p
                                    className="text-sm text-[var(--color-cream-100)]/80 font-light leading-relaxed mb-8 max-w-xl drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.5, duration: 0.8 }}
                                >
                                    {t('taiwanInfo.desc2')}
                                </motion.p>

                                {/* Fact cards row - inside the image */}
                                <motion.div
                                    className="grid grid-cols-2 md:grid-cols-4 gap-3"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.6, duration: 0.8 }}
                                >
                                    {facts.map((item, i) => (
                                        <motion.div
                                            key={item.label}
                                            className="relative rounded-xl px-4 py-3 backdrop-blur-xl border border-white/10 group cursor-default overflow-hidden"
                                            style={{ background: 'rgba(5,5,10,0.8)' }}
                                            initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                            viewport={{ once: true }}
                                            whileHover={{ y: -5, scale: 1.05, borderColor: 'rgba(240,192,64,0.25)' }}
                                            transition={{ type: 'spring', stiffness: 400, damping: 25, delay: 0.7 + i * 0.1 }}
                                        >
                                            {/* Shimmer sweep on hover */}
                                            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none" />
                                            <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-gold-500)]/5 to-[var(--color-accent-blue)]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="text-sm">{item.icon}</span>
                                                <span className="relative z-10 text-[9px] tracking-[0.15em] uppercase text-[var(--color-cream-100)]/40 font-light transition-colors duration-300 group-hover:text-[var(--color-cream-100)]/60">
                                                    {item.label}
                                                </span>
                                            </div>
                                            <span className="relative z-10 text-lg font-[Outfit] font-bold text-[var(--color-cream-100)] block transition-colors duration-300 group-hover:text-[var(--color-gold-500)]">
                                                {item.value}
                                            </span>
                                        </motion.div>
                                    ))}
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Bottom description */}
                <motion.p
                    className="text-sm text-[var(--color-cream-100)]/40 font-light leading-relaxed max-w-3xl mx-auto text-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                >
                    {t('taiwanInfo.desc3')}
                </motion.p>
            </div>
        </section>
    )
}
