import React from 'react'
import { useLanguage } from '../i18n/LanguageContext'

export default function Footer() {
    const { t } = useLanguage()

    return (
        <footer className="w-full py-8 px-6 border-t border-[var(--color-cream-100)]/8">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <span className="text-lg">🏛️</span>
                    <span className="font-[Outfit] text-sm font-medium text-[var(--color-cream-100)]/50 tracking-wider">
                        {t('footer.brand')}
                    </span>
                </div>
                <p className="text-xs text-[var(--color-cream-100)]/25 font-light tracking-wide">
                    {t('footer.tagline')}
                </p>
                <div className="flex items-center gap-4">
                    <span className="text-xs text-[var(--color-cream-100)]/20">{t('footer.tech')}</span>
                </div>
            </div>
        </footer>
    )
}
