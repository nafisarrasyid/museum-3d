import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const facts = [
    {
        icon: '🏛️',
        title: 'National Palace Museum',
        fact: 'Houses over 696,000 artifacts spanning 8,000 years of Chinese history, making it one of the largest collections in the world.',
    },
    {
        icon: '🎭',
        title: 'Living Heritage',
        fact: "Taiwan's temples and festivals preserve ancient traditions that have been practiced for centuries, blending Taoist, Buddhist, and folk customs.",
    },
    {
        icon: '🏔️',
        title: 'Natural Wonders',
        fact: 'Taiwan has over 200 peaks above 3,000 meters, earning it the historical Portuguese name "Ilha Formosa" — Beautiful Island.',
    },
    {
        icon: '🎨',
        title: 'Art & Innovation',
        fact: 'Taiwan is a global leader in merging technology with cultural preservation, using 3D scanning and AR to digitize priceless artifacts.',
    },
]

export default function DidYouKnowSection() {
    const [activeIndex, setActiveIndex] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % facts.length)
        }, 5000)
        return () => clearInterval(interval)
    }, [])

    const currentFact = facts[activeIndex]

    return (
        <section className="relative py-24 md:py-32 px-6">
            <div className="max-w-4xl mx-auto text-center">
                {/* Section Label */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-12"
                >
                    <span className="text-xs tracking-[0.3em] uppercase text-[var(--color-gold-500)]/60 font-[Inter] font-light">
                        Did You Know?
                    </span>
                </motion.div>

                {/* Fact Card */}
                <div className="relative min-h-[220px] flex items-center justify-center">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeIndex}
                            initial={{ opacity: 0, y: 30, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -20, scale: 0.95 }}
                            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                            className="glass rounded-2xl p-10 md:p-14 max-w-2xl mx-auto"
                        >
                            <span className="text-4xl block mb-5">{currentFact.icon}</span>
                            <h3 className="font-[Outfit] text-xl md:text-2xl font-semibold text-white mb-4">
                                {currentFact.title}
                            </h3>
                            <p className="text-sm md:text-base text-white/50 font-light leading-relaxed">
                                {currentFact.fact}
                            </p>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Dot Indicators */}
                <div className="flex items-center justify-center gap-3 mt-8">
                    {facts.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setActiveIndex(i)}
                            className={`w-2 h-2 rounded-full transition-all duration-500 cursor-pointer border-none ${i === activeIndex
                                    ? 'bg-[var(--color-gold-500)] w-6'
                                    : 'bg-white/20 hover:bg-white/40'
                                }`}
                            aria-label={`Show fact ${i + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}
