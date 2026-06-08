import React, { createContext, useContext, useState, useCallback } from 'react'
import { translations } from './translations'

const LanguageContext = createContext()

export function LanguageProvider({ children }) {
    const [lang, setLang] = useState('EN')

    const t = useCallback((key) => {
        const keys = key.split('.')
        let value = translations[lang]
        for (const k of keys) {
            value = value?.[k]
        }
        return value ?? key
    }, [lang])

    // Get translated museum data merged with original museum object
    const getMuseumT = useCallback((museum) => {
        const museumT = translations[lang]?.museums?.[museum.id]
        if (!museumT) return museum
        return {
            ...museum,
            name: museumT.name ?? museum.name,
            shortName: museumT.shortName ?? museum.shortName,
            subtitle: museumT.subtitle ?? museum.subtitle,
            tagline: museumT.tagline ?? museum.tagline,
            history: museumT.history ?? museum.history,
            artifacts: museum.artifacts.map(a => {
                const aT = museumT.artifacts?.[a.id]
                return aT ? { ...a, name: aT.name ?? a.name, description: aT.description ?? a.description } : a
            }),
        }
    }, [lang])

    return (
        <LanguageContext.Provider value={{ lang, setLang, t, getMuseumT }}>
            {children}
        </LanguageContext.Provider>
    )
}

export function useLanguage() {
    const context = useContext(LanguageContext)
    if (!context) throw new Error('useLanguage must be used within a LanguageProvider')
    return context
}
