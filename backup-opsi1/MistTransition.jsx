import React from 'react'
import { motion } from 'framer-motion'

export default function MistTransition() {
    return (
        <div className="relative w-full h-12 md:h-16 overflow-hidden pointer-events-none select-none">
            <div
                className="absolute inset-0"
                style={{
                    background:
                        'linear-gradient(to bottom, var(--color-dark-900), transparent 30%, transparent 70%, var(--color-dark-900))',
                }}
            />

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-4 w-full max-w-md">
                <motion.span
                    className="block flex-1 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-gold-500)]/30 to-transparent"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                />
                <motion.span
                    className="text-[var(--color-gold-500)]/40 text-[10px]"
                    initial={{ opacity: 0, rotate: -90 }}
                    whileInView={{ opacity: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                >
                    ✦
                </motion.span>
                <motion.span
                    className="block flex-1 h-[1px] bg-gradient-to-r from-transparent via-[var(--color-gold-500)]/30 to-transparent"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                />
            </div>
        </div>
    )
}
