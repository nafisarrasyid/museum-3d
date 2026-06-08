import React, { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { museums } from '../data/museumData'

const containerVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.2 },
    },
}

const cardVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
    },
}

const museumIcons = {
    'southern-palace': '🏯',
    'yunlin-puppet': '🎭',
}

function ParallaxCard({ museum, icon, onClick }) {
    const cardRef = useRef(null)
    const x = useMotionValue(0)
    const y = useMotionValue(0)

    // Smooth springs for the 3D tilt
    const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 })
    const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 })

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"])
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"])

    // Background moves slightly opposite/slower to create parallax
    const bgX = useTransform(mouseXSpring, [-0.5, 0.5], ["-3%", "3%"])
    const bgY = useTransform(mouseYSpring, [-0.5, 0.5], ["-3%", "3%"])

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    }

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    }

    return (
        <motion.div
            variants={cardVariants}
            className="w-full h-[450px]"
            style={{ perspective: 1000 }}
        >
            <motion.div
                ref={cardRef}
                className="group relative w-full h-full cursor-pointer"
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                onClick={onClick}
            >
                {/* Outermost styling and clipping container for the background */}
                <div 
                    className="absolute inset-0 rounded-2xl overflow-hidden backdrop-blur-md bg-[var(--color-dark-900)]/60 border border-white/5 shadow-2xl transition-all duration-500 group-hover:bg-[var(--color-dark-900)]/30 group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)] group-hover:border-white/10"
                    style={{ transform: "translateZ(0)" }}
                >
                    {/* Parallax Background */}
                    <motion.div 
                        className="absolute -inset-[10%] w-[120%] h-[120%] z-0"
                        style={{ x: bgX, y: bgY }}
                    >
                        <img 
                            src={museum.image} 
                            alt={museum.name} 
                            className="w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-opacity duration-700 blur-[3px] group-hover:blur-[1px]" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-dark-900)] via-[var(--color-dark-900)]/60 to-transparent" />
                    </motion.div>
                    
                    {/* Accent line top */}
                    <div 
                        className="absolute top-0 left-0 right-0 h-[3px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" 
                        style={{ background: `linear-gradient(90deg, transparent, ${museum.accent}, transparent)` }} 
                    />
                </div>

                {/* 3D Content Container with translateZ to lift it from the background */}
                <motion.div 
                    className="absolute inset-0 p-8 flex flex-col items-center justify-end text-center pointer-events-none"
                    style={{ transform: "translateZ(60px)" }}
                >
                    {/* Decorative Background Chinese Characters */}
                    <div className="absolute inset-0 flex items-center justify-center overflow-hidden z-0">
                        <span 
                            className="text-[120px] font-serif font-black opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-700 select-none whitespace-nowrap tracking-widest mt-12"
                            style={{ writingMode: 'vertical-rl', color: museum.accent }}
                        >
                            {museum.subtitle}
                        </span>
                    </div>

                    <div className="relative z-10 flex flex-col items-center">
                        {/* Icon */}
                        <div className="text-4xl mb-6 transition-transform duration-500 group-hover:-translate-y-2 group-hover:drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                            {icon}
                        </div>

                        <span className="text-[9px] tracking-[0.4em] text-white/40 mb-3 font-light uppercase">
                            Cultural Heritage
                        </span>

                        <h3 
                            className="font-[Outfit] text-2xl md:text-3xl font-bold text-white mb-4 leading-tight drop-shadow-lg transition-colors duration-300"
                        >
                            <span className="group-hover:text-transparent group-hover:bg-clip-text" style={{ backgroundImage: `linear-gradient(90deg, #fff, ${museum.accent})` }}>
                                {museum.shortName}
                            </span>
                        </h3>

                        <p className="text-xs text-white/50 mb-8 font-light leading-relaxed max-w-[220px] transition-all duration-500 group-hover:text-white/80">
                            {museum.tagline}
                        </p>

                        {/* CTA / Micro-interaction Button */}
                        <div 
                            className="flex items-center gap-3 px-6 py-2.5 rounded-full border border-white/5 bg-white/5 backdrop-blur-md transition-all duration-300 group-hover:bg-white/10 group-hover:border-white/20 group-hover:-translate-y-1"
                            style={{ boxShadow: `0 0 0 rgba(0,0,0,0) inset` }}
                        >
                            <span 
                                className="text-[10px] tracking-[0.2em] uppercase font-bold text-white transition-colors duration-300"
                            >
                                Explore
                            </span>
                            <svg 
                                className="w-3.5 h-3.5 transition-all duration-300 group-hover:translate-x-1 group-hover:drop-shadow-[0_0_8px_currentColor]" 
                                style={{ color: museum.accent }}
                                fill="none" 
                                stroke="currentColor" 
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3"/>
                            </svg>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </motion.div>
    )
}

export default function MuseumSelection({ onSelectMuseum }) {
    return (
        <section
            id="museum-selection"
            className="relative min-h-screen flex flex-col items-center justify-center py-24 px-6"
        >
            {/* Section header */}
            <motion.div
                className="text-center mb-16"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8 }}
            >
                <span className="text-xs tracking-[0.3em] uppercase text-white/40 font-[Inter] font-light">
                    Select Your Destination
                </span>
                <h2 className="font-[Outfit] text-[clamp(2rem,5vw,3.5rem)] font-bold text-white mt-4 mb-4">
                    Choose a Museum
                </h2>
                <div className="flex items-center justify-center gap-3 text-[var(--color-gold-500)]/50 text-sm">
                    <span className="w-8 h-[1px] bg-[var(--color-gold-500)]/30" />
                    <span>◆</span>
                    <span className="w-8 h-[1px] bg-[var(--color-gold-500)]/30" />
                </div>
            </motion.div>

            {/* Parallax Museum cards grid */}
            <motion.div
                className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
            >
                {museums.map((museum) => (
                    <ParallaxCard 
                        key={museum.id} 
                        museum={museum} 
                        icon={museumIcons[museum.id]}
                        onClick={() => onSelectMuseum(museum)} 
                    />
                ))}
            </motion.div>
        </section>
    )
}
