import React from 'react'
import { motion } from 'framer-motion'

const locations = [
    { name: 'National Palace Museum', region: 'Taipei', top: '18%', left: '72%', icon: '🏯' },
    { name: 'National Science Museum', region: 'Taichung', top: '38%', left: '55%', icon: '🔬' },
    { name: 'Fo Guang Shan Museum', region: 'Kaohsiung', top: '72%', left: '55%', icon: '🏔️' },
]

export default function MapSection() {
    return (
        <section className="relative py-24 md:py-32 px-6">
            <div className="max-w-6xl mx-auto">
                {/* Section Header */}
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-xs tracking-[0.3em] uppercase text-white/40 font-[Inter] font-light">
                        Cultural Map
                    </span>
                    <h2 className="font-[Outfit] text-[clamp(2rem,5vw,3.5rem)] font-bold text-white mt-4 mb-4">
                        Across the Island
                    </h2>
                    <div className="flex items-center justify-center gap-3 text-[var(--color-gold-500)]/50 text-sm">
                        <span className="w-8 h-[1px] bg-[var(--color-gold-500)]/30" />
                        <span>◆</span>
                        <span className="w-8 h-[1px] bg-[var(--color-gold-500)]/30" />
                    </div>
                </motion.div>

                {/* Map Visualization */}
                <motion.div
                    className="relative w-full max-w-xl mx-auto aspect-[3/4]"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                >
                    {/* Stylized island shape */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div
                            className="w-[55%] h-[85%] rounded-[45%_55%_60%_40%/30%_45%_55%_70%] opacity-10"
                            style={{
                                background: 'linear-gradient(135deg, var(--color-gold-500), var(--color-accent-teal))',
                                filter: 'blur(2px)',
                            }}
                        />
                        <div
                            className="absolute w-[53%] h-[83%] rounded-[45%_55%_60%_40%/30%_45%_55%_70%] border border-[var(--color-gold-500)]/20"
                        />
                    </div>

                    {/* Location Pins */}
                    {locations.map((loc, i) => (
                        <motion.div
                            key={loc.name}
                            className="absolute group cursor-pointer"
                            style={{ top: loc.top, left: loc.left }}
                            initial={{ opacity: 0, scale: 0 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.3 + i * 0.15 }}
                        >
                            {/* Pulse ring */}
                            <div className="absolute -inset-3 rounded-full border border-[var(--color-gold-500)]/20 animate-ping" style={{ animationDuration: '3s' }} />

                            {/* Pin */}
                            <div className="relative w-8 h-8 rounded-full glass flex items-center justify-center text-sm transition-transform duration-300 group-hover:scale-125 group-hover:shadow-[0_0_20px_rgba(201,168,76,0.3)]">
                                {loc.icon}
                            </div>

                            {/* Label */}
                            <div className="absolute left-10 top-1/2 -translate-y-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                                <div className="glass rounded-lg px-3 py-2">
                                    <p className="text-xs font-[Outfit] font-semibold text-white">{loc.name}</p>
                                    <p className="text-[10px] text-white/40">{loc.region}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
