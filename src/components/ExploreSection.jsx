import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { museums } from '../data/museumData'
import { useLanguage } from '../i18n/LanguageContext'

/* ─── Distances between museums (real approximate) ─── */
const distances = [
    { from: 'Yunlin', to: 'Chiayi', km: '30 km', time: '~30min drive' },
    { from: 'Chiayi', to: 'Tainan', km: '65 km', time: '~50min drive' },
]

const museumMeta = [
    { id: 'yunlin-puppet', city: 'Yunlin', cityZh: '雲林縣', icon: '01' },
    { id: 'southern-palace', city: 'Chiayi', cityZh: '嘉義縣', icon: '02' },
]

/* ─── Distance connector between cards (desktop — vertical) ─── */
function DistanceConnector({ distance, index }) {
    return (
        <motion.div
            className="hidden md:flex flex-col items-center justify-center gap-1 self-stretch py-8 shrink-0"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6 + index * 0.2 }}
        >
            <div className="flex-1 w-[1px] border-l border-dashed border-[var(--color-gold-500)]/20" />
            <div className="relative px-3 py-2 rounded-full border border-[var(--color-gold-500)]/15 bg-[var(--color-gold-500)]/5 backdrop-blur-sm">
                <span className="text-[10px] font-[Outfit] font-semibold text-[var(--color-gold-500)] tracking-wider">{distance.km}</span>
            </div>
            <span className="text-[8px] text-[var(--color-cream-100)]/25 tracking-wider uppercase whitespace-nowrap">{distance.time}</span>
            <div className="flex-1 w-[1px] border-l border-dashed border-[var(--color-gold-500)]/20" />
        </motion.div>
    )
}

/* ─── Distance connector (mobile — horizontal) ─── */
function MobileDistanceConnector({ distance, index }) {
    return (
        <motion.div
            className="flex md:hidden items-center justify-center gap-3 py-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.4 + index * 0.2 }}
        >
            <div className="flex-1 h-[1px] border-t border-dashed border-[var(--color-gold-500)]/20" />
            <div className="flex items-center gap-2">
                <svg className="w-3 h-3 text-[var(--color-gold-500)]/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
                <span className="text-[10px] font-[Outfit] font-semibold text-[var(--color-gold-500)]/60 tracking-wider">{distance.km}</span>
                <span className="text-[8px] text-[var(--color-cream-100)]/25 tracking-wider">{distance.time}</span>
            </div>
            <div className="flex-1 h-[1px] border-t border-dashed border-[var(--color-gold-500)]/20" />
        </motion.div>
    )
}

/* ─── Scroll-animated section header decoration ─── */
function AnimatedDivider() {
    return (
        <div className="flex items-center justify-center gap-3 text-[var(--color-gold-500)]/50 text-sm">
            <motion.span className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[var(--color-gold-500)]/40"
                initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }} style={{ transformOrigin: 'right' }} />
            <span>◆</span>
            <motion.span className="w-12 h-[1px] bg-gradient-to-l from-transparent to-[var(--color-gold-500)]/40"
                initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }} style={{ transformOrigin: 'left' }} />
        </div>
    )
}

/* ─── Museum Card ─── */
function MuseumCard({ museum, meta, museumT, index, onClick }) {
    const color = museum.accent

    return (
        <motion.div
            className="group relative flex-1 min-w-0 cursor-pointer"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 + index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
            whileHover={{ y: -8, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
        >
            <div
                className="relative rounded-2xl overflow-hidden border transition-all duration-500 group-hover:border-opacity-40 h-full"
                style={{
                    background: `linear-gradient(165deg, rgba(14,16,40,0.95), rgba(22,20,56,0.85))`,
                    borderColor: `${color}18`,
                }}
            >
                {/* Animated top border — slides in from left */}
                <div className="absolute top-0 left-0 right-0 h-[2px] z-20 overflow-hidden">
                    <div className="w-full h-full -translate-x-full group-hover:translate-x-0 transition-transform duration-700 ease-out"
                        style={{ background: `linear-gradient(90deg, transparent, ${color}, ${color}80, transparent)` }} />
                </div>

                {/* Hover glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{ background: `radial-gradient(ellipse at 50% 0%, ${color}10, transparent 70%)` }} />

                {/* Shimmer sweep on hover */}
                <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
                    <div className="absolute inset-0 w-[200%] -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"
                        style={{ background: `linear-gradient(105deg, transparent 40%, ${color}08 48%, rgba(255,255,255,0.04) 50%, ${color}08 52%, transparent 60%)` }} />
                </div>

                {/* Image */}
                <div className="relative h-44 md:h-52 overflow-hidden">
                    <img src={museum.image} alt={museumT.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[rgba(14,16,40,1)] via-[rgba(14,16,40,0.4)] to-transparent" />

                    {/* Number badge */}
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                        <span className="w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-[Outfit] font-bold backdrop-blur-md"
                            style={{ background: `${color}25`, color, border: `1px solid ${color}30` }}>
                            {meta.icon}
                        </span>
                    </div>

                    {/* Artifact count */}
                    <div className="absolute top-3 right-3">
                        <span className="text-[10px] tracking-wider uppercase font-medium px-2.5 py-1 rounded-full backdrop-blur-md"
                            style={{ background: 'rgba(0,0,0,0.5)', color: `${color}cc`, border: `1px solid ${color}20` }}>
                            {museum.artifacts.length} artifacts
                        </span>
                    </div>
                </div>

                {/* Content */}
                <div className="relative px-5 pb-5 -mt-2">
                    {/* City */}
                    <div className="flex items-center gap-2 mb-2">
                        <svg className="w-3 h-3 shrink-0" style={{ color: `${color}99` }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span className="text-[10px] tracking-[0.15em] uppercase font-light" style={{ color: `${color}aa` }}>
                            {meta.city} · {meta.cityZh}
                        </span>
                    </div>

                    {/* Chinese subtitle */}
                    <span className="text-xs text-[var(--color-cream-100)]/25 font-light block mb-1">{museumT.subtitle}</span>

                    {/* Museum name */}
                    <h3 className="font-[Outfit] text-lg md:text-xl font-semibold text-[var(--color-cream-100)] leading-tight mb-2 group-hover:text-[var(--color-gold-500)] transition-colors duration-300">
                        {museumT.shortName}
                    </h3>

                    {/* Tagline */}
                    <p className="text-[11px] text-[var(--color-cream-100)]/35 leading-relaxed font-light line-clamp-2 mb-4">{museumT.tagline}</p>

                    {/* Divider */}
                    <div className="h-[1px] w-full mb-3" style={{ background: `linear-gradient(90deg, ${color}20, transparent)` }} />

                    {/* Bottom row */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="text-center">
                                <span className="text-sm font-[Outfit] font-bold block" style={{ color }}>{museum.artifacts.length}</span>
                                <span className="text-[8px] text-[var(--color-cream-100)]/25 uppercase tracking-wider">Items</span>
                            </div>
                            <div className="w-[1px] h-6 bg-[var(--color-cream-100)]/10" />
                            <div className="text-center">
                                <span className="text-sm font-[Outfit] font-bold block" style={{ color }}>3D</span>
                                <span className="text-[8px] text-[var(--color-cream-100)]/25 uppercase tracking-wider">View</span>
                            </div>
                            <div className="w-[1px] h-6 bg-[var(--color-cream-100)]/10" />
                            <div className="text-center">
                                <span className="text-sm font-[Outfit] font-bold block" style={{ color }}>360°</span>
                                <span className="text-[8px] text-[var(--color-cream-100)]/25 uppercase tracking-wider">Rotate</span>
                            </div>
                        </div>
                        <div className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                            style={{ background: `${color}15`, border: `1px solid ${color}25` }}>
                            <svg className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" style={{ color }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Bottom glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{ background: `radial-gradient(circle at 50% 100%, ${color}08 0%, transparent 60%)` }} />
            </div>
        </motion.div>
    )
}

/* ─── Main Explore Section ─── */
export default function ExploreSection({ onSelectMuseum }) {
    const { t, getMuseumT } = useLanguage()
    const sectionRef = useRef(null)

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start end', 'end start'],
    })
    const yOffset = useTransform(scrollYProgress, [0, 1], [40, -40])

    return (
        <section ref={sectionRef} className="relative py-14 md:py-20 px-6">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <motion.div
                    className="text-center mb-10"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-xs tracking-[0.3em] uppercase text-[var(--color-cream-100)]/40 font-[Inter] font-light">
                        {t('explore.sectionLabel')}
                    </span>
                    <h2 className="font-[Outfit] text-[clamp(2rem,5vw,3.5rem)] font-bold text-[var(--color-cream-100)] mt-3 mb-3">
                        {t('explore.title')}
                    </h2>
                    <AnimatedDivider />
                    <p className="text-sm text-[var(--color-cream-100)]/40 mt-3 max-w-lg mx-auto font-light">
                        {t('explore.description')}
                    </p>
                </motion.div>

                {/* Desktop: cards side-by-side with distance connectors */}
                <motion.div className="hidden md:flex items-stretch gap-0" style={{ y: yOffset }}>
                    {museumMeta.map((meta, i) => {
                        const museum = museums.find(m => m.id === meta.id)
                        const museumT = getMuseumT(museum)
                        return (
                            <React.Fragment key={meta.id}>
                                <MuseumCard museum={museum} meta={meta} museumT={museumT} index={i} onClick={() => onSelectMuseum(museum.id)} />
                                {i < distances.length && <DistanceConnector distance={distances[i]} index={i} />}
                            </React.Fragment>
                        )
                    })}
                </motion.div>

                {/* Mobile: stacked cards with distance connectors */}
                <motion.div className="flex md:hidden flex-col gap-0" style={{ y: yOffset }}>
                    {museumMeta.map((meta, i) => {
                        const museum = museums.find(m => m.id === meta.id)
                        const museumT = getMuseumT(museum)
                        return (
                            <React.Fragment key={meta.id}>
                                <MuseumCard museum={museum} meta={meta} museumT={museumT} index={i} onClick={() => onSelectMuseum(museum.id)} />
                                {i < distances.length && <MobileDistanceConnector distance={distances[i]} index={i} />}
                            </React.Fragment>
                        )
                    })}
                </motion.div>
            </div>
        </section>
    )
}
