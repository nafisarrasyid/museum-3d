import React from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../i18n/LanguageContext'

export default function Navbar({ currentView, museum, onNavigate }) {
    const { t, getMuseumT } = useLanguage()
    const museumT = museum ? getMuseumT(museum) : null

    return (
        <motion.nav
            className="fixed top-0 left-0 right-0 z-40 px-6 md:px-10 py-4 pointer-events-none"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between glass rounded-2xl px-6 py-3 pointer-events-auto shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
                {/* Logo / Title */}
                <button
                    onClick={() => onNavigate('home')}
                    className="flex items-center gap-3 bg-transparent border-none cursor-pointer group"
                >
                    <span className="text-lg">🏛️</span>
                    <span className="font-[Outfit] text-sm font-semibold text-[var(--color-cream-100)]/80 group-hover:text-[var(--color-cream-100)] transition-colors duration-300 tracking-wider hidden sm:block">
                        {t('nav.brand')}
                    </span>
                </button>

                {/* Breadcrumb navigation */}
                <div className="flex items-center gap-2 text-xs">
                    <button
                        onClick={() => onNavigate('home')}
                        className={`bg-transparent border-none cursor-pointer tracking-wider uppercase transition-colors duration-300 ${currentView === 'home' ? 'text-[var(--color-gold-500)]' : 'text-[var(--color-cream-200)]/40 hover:text-[var(--color-cream-200)]/70'
                            }`}
                    >
                        {t('nav.home')}
                    </button>

                    {(currentView === 'museum' || currentView === 'gallery') && museumT && (
                        <>
                            <span className="text-[var(--color-cream-200)]/20">/</span>
                            <button
                                onClick={() => onNavigate('museum')}
                                className={`bg-transparent border-none cursor-pointer tracking-wider uppercase transition-colors duration-300 ${currentView === 'museum' ? 'text-[var(--color-gold-500)]' : 'text-[var(--color-cream-200)]/40 hover:text-[var(--color-cream-200)]/70'
                                    }`}
                                style={{ color: currentView === 'museum' ? museum.accent : undefined }}
                            >
                                {museumT.shortName}
                            </button>
                        </>
                    )}

                    {currentView === 'gallery' && (
                        <>
                            <span className="text-[var(--color-cream-200)]/20">/</span>
                            <span style={{ color: museum?.accent }} className="tracking-wider uppercase">
                                {t('nav.collection')}
                            </span>
                        </>
                    )}
                </div>
            </div>
        </motion.nav>
    )
}
