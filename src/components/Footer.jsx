import React from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../i18n/LanguageContext'

export default function Footer() {
    const { t } = useLanguage()

    return (
        <motion.footer
            className="w-full py-8 px-6 border-t border-[var(--color-cream-100)]/8 relative overflow-hidden"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
        >
            {/* Subtle animated gradient line at top */}
            <div className="absolute top-0 left-0 right-0 h-[1px] overflow-hidden">
                <div
                    className="h-full w-[200%] gradient-border-animated"
                    style={{
                        background: 'linear-gradient(90deg, transparent, var(--color-gold-500), var(--color-accent-blue), var(--color-accent-purple), var(--color-gold-500), transparent)',
                        backgroundSize: '200% 100%',
                    }}
                />
            </div>

            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                <motion.div
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <span className="text-lg">🏛️</span>
                    <span className="font-[Outfit] text-sm font-medium text-[var(--color-cream-100)]/50 tracking-wider">
                        {t('footer.brand')}
                    </span>
                </motion.div>

                <motion.p
                    className="text-xs text-[var(--color-cream-100)]/25 font-light tracking-wide"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                >
                    {t('footer.tagline')}
                </motion.p>

                <motion.div
                    className="flex items-center gap-4"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <span className="text-xs text-[var(--color-cream-100)]/20">{t('footer.tech')}</span>
                </motion.div>
            </div>
        </motion.footer>
    )
}
