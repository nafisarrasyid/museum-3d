import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '../i18n/LanguageContext'

const languages = [
    { code: 'ID', label: 'Indonesia', flagUrl: 'https://flagcdn.com/w40/id.png' },
    { code: 'EN', label: 'English', flagUrl: 'https://flagcdn.com/w40/gb.png' },
    { code: 'TW', label: '繁體中文', flagUrl: 'https://flagcdn.com/w40/tw.png' },
]

export default function LanguageSelector() {
    const { lang, setLang } = useLanguage()
    const [isOpen, setIsOpen] = useState(false)
    const ref = useRef(null)

    useEffect(() => {
        const handler = (e) => {
            if (ref.current && !ref.current.contains(e.target)) setIsOpen(false)
        }
        document.addEventListener('mousedown', handler)
        return () => document.removeEventListener('mousedown', handler)
    }, [])

    const current = languages.find(l => l.code === lang)

    return (
        <div ref={ref} className="fixed bottom-6 right-6 z-50">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute bottom-full right-0 mb-2 py-1.5 w-44 bg-[var(--color-dark-800)]/95 border border-[var(--color-gold-500)]/15 rounded-lg shadow-xl overflow-hidden backdrop-blur-xl"
                    >
                        {languages.map((l) => (
                            <button
                                key={l.code}
                                onClick={() => {
                                    setLang(l.code)
                                    setIsOpen(false)
                                }}
                                className={`w-full text-left px-4 py-2.5 text-xs tracking-wider transition-colors duration-200 cursor-pointer border-none flex items-center gap-2.5 ${lang === l.code
                                    ? 'bg-[var(--color-gold-500)]/10 text-[var(--color-gold-500)] font-semibold'
                                    : 'text-[var(--color-cream-100)]/60 hover:bg-[var(--color-gold-500)]/5 hover:text-[var(--color-cream-100)]'
                                    }`}
                            >
                                <img src={l.flagUrl} alt={l.label} className="w-5 h-auto rounded-sm" />
                                <span>{l.label}</span>
                            </button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 bg-transparent border-none cursor-pointer text-[var(--color-cream-100)]/50 hover:text-[var(--color-cream-100)] transition-colors duration-300 text-xs tracking-wider"
            >
                <img src={current?.flagUrl} alt={current?.label} className="w-5 h-auto rounded-sm" />
                <span>{current?.label}</span>
                <svg className={`w-3 h-3 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>
        </div>
    )
}
