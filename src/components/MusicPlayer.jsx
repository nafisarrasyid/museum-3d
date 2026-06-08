import React, { useState, useRef, useCallback, useEffect } from 'react'
import { motion } from 'framer-motion'

function createMuseumAmbience(audioCtx) {
    const master = audioCtx.createGain()
    master.gain.value = 0.15

    const compressor = audioCtx.createDynamicsCompressor()
    compressor.threshold.value = -24
    compressor.knee.value = 12
    compressor.ratio.value = 3

    // Reverb via convolver (synthetic impulse response)
    const convolver = audioCtx.createConvolver()
    const reverbLen = audioCtx.sampleRate * 3
    const reverbBuf = audioCtx.createBuffer(2, reverbLen, audioCtx.sampleRate)
    for (let ch = 0; ch < 2; ch++) {
        const data = reverbBuf.getChannelData(ch)
        for (let i = 0; i < reverbLen; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / reverbLen, 2.5)
        }
    }
    convolver.buffer = reverbBuf

    const reverbGain = audioCtx.createGain()
    reverbGain.gain.value = 0.4

    const dryGain = audioCtx.createGain()
    dryGain.gain.value = 0.6

    compressor.connect(dryGain)
    compressor.connect(convolver)
    convolver.connect(reverbGain)
    dryGain.connect(master)
    reverbGain.connect(master)
    master.connect(audioCtx.destination)

    // Pentatonic scale notes for museum ambience (C D E G A across octaves)
    const padNotes = [130.81, 164.81, 196.00, 261.63, 329.63] // C3, E3, G3, C4, E4
    const pianoNotes = [
        523.25, 587.33, 659.25, 783.99, 880.00, // C5, D5, E5, G5, A5
        392.00, 440.00, 329.63, 261.63, 349.23,  // G4, A4, E4, C4, F4
    ]

    const loopLen = 8.0 // 8 seconds per loop - slow, contemplative

    function scheduleLoop() {
        const now = audioCtx.currentTime
        const loopStart = now + 0.05

        // --- Ambient pad (sustained drone) ---
        const padChord = [padNotes[0], padNotes[2], padNotes[3]] // C3, G3, C4
        padChord.forEach(freq => {
            const osc = audioCtx.createOscillator()
            osc.type = 'sine'
            osc.frequency.value = freq
            osc.detune.value = (Math.random() - 0.5) * 8

            const osc2 = audioCtx.createOscillator()
            osc2.type = 'sine'
            osc2.frequency.value = freq * 1.002 // slight detuning for warmth

            const g = audioCtx.createGain()
            g.gain.setValueAtTime(0.001, loopStart)
            g.gain.exponentialRampToValueAtTime(0.04, loopStart + 2.0)
            g.gain.setValueAtTime(0.04, loopStart + 5.0)
            g.gain.exponentialRampToValueAtTime(0.001, loopStart + 7.8)

            const lp = audioCtx.createBiquadFilter()
            lp.type = 'lowpass'
            lp.frequency.value = 800
            lp.Q.value = 0.5

            osc.connect(lp)
            osc2.connect(lp)
            lp.connect(g)
            g.connect(compressor)

            osc.start(loopStart)
            osc.stop(loopStart + 8.0)
            osc2.start(loopStart)
            osc2.stop(loopStart + 8.0)
        })

        // --- Gentle piano-like notes (sparse, random from scale) ---
        const noteCount = 3 + Math.floor(Math.random() * 3) // 3-5 notes per loop
        const usedTimes = []
        for (let n = 0; n < noteCount; n++) {
            const t = 0.5 + Math.random() * 6.5 // spread across the loop
            usedTimes.push(t)
            const freq = pianoNotes[Math.floor(Math.random() * pianoNotes.length)]

            // Piano-like: sharp attack, gentle decay using triangle wave + filter
            const osc = audioCtx.createOscillator()
            osc.type = 'triangle'
            osc.frequency.value = freq

            // Harmonics for bell-like quality
            const osc2 = audioCtx.createOscillator()
            osc2.type = 'sine'
            osc2.frequency.value = freq * 2
            const g2 = audioCtx.createGain()
            g2.gain.setValueAtTime(0.015, loopStart + t)
            g2.gain.exponentialRampToValueAtTime(0.001, loopStart + t + 1.5)

            const lp = audioCtx.createBiquadFilter()
            lp.type = 'lowpass'
            lp.frequency.setValueAtTime(2500, loopStart + t)
            lp.frequency.exponentialRampToValueAtTime(400, loopStart + t + 2.0)

            const g = audioCtx.createGain()
            g.gain.setValueAtTime(0.001, loopStart + t)
            g.gain.linearRampToValueAtTime(0.06, loopStart + t + 0.02) // sharp attack
            g.gain.exponentialRampToValueAtTime(0.001, loopStart + t + 2.5) // slow decay

            osc.connect(lp)
            lp.connect(g)
            g.connect(compressor)

            osc2.connect(g2)
            g2.connect(compressor)

            osc.start(loopStart + t)
            osc.stop(loopStart + t + 3.0)
            osc2.start(loopStart + t)
            osc2.stop(loopStart + t + 2.0)
        }

        // --- Subtle high-frequency shimmer (like distant wind chimes) ---
        const shimmerTime = 2.0 + Math.random() * 4.0
        const shimmerFreq = 1200 + Math.random() * 800
        const shimOsc = audioCtx.createOscillator()
        shimOsc.type = 'sine'
        shimOsc.frequency.value = shimmerFreq
        const shimG = audioCtx.createGain()
        shimG.gain.setValueAtTime(0.001, loopStart + shimmerTime)
        shimG.gain.linearRampToValueAtTime(0.008, loopStart + shimmerTime + 0.01)
        shimG.gain.exponentialRampToValueAtTime(0.001, loopStart + shimmerTime + 3.0)
        shimOsc.connect(shimG)
        shimG.connect(compressor)
        shimOsc.start(loopStart + shimmerTime)
        shimOsc.stop(loopStart + shimmerTime + 3.5)
    }

    // Schedule loops
    scheduleLoop()
    const intervalId = setInterval(() => {
        if (audioCtx.state === 'running') scheduleLoop()
    }, loopLen * 1000)

    return {
        stop: () => {
            clearInterval(intervalId)
        },
        master,
    }
}

export default function MusicPlayer() {
    const [isPlaying, setIsPlaying] = useState(false)
    const audioCtxRef = useRef(null)
    const musicRef = useRef(null)

    const toggle = useCallback(() => {
        if (isPlaying) {
            musicRef.current?.stop()
            audioCtxRef.current?.close()
            musicRef.current = null
            audioCtxRef.current = null
            setIsPlaying(false)
        } else {
            const ctx = new (window.AudioContext || window.webkitAudioContext)()
            audioCtxRef.current = ctx
            musicRef.current = createMuseumAmbience(ctx)
            setIsPlaying(true)
        }
    }, [isPlaying])

    useEffect(() => {
        return () => {
            musicRef.current?.stop()
            audioCtxRef.current?.close()
        }
    }, [])

    return (
        <motion.button
            onClick={toggle}
            className="fixed bottom-6 left-6 z-50 flex items-center gap-2 bg-transparent border-none cursor-pointer text-[var(--color-cream-100)]/40 hover:text-[var(--color-cream-100)] transition-colors duration-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            title={isPlaying ? 'Mute music' : 'Play music'}
        >
            <div className="flex items-end gap-[3px] h-4 w-5">
                {[0, 1, 2, 3].map((i) => (
                    <motion.span
                        key={i}
                        className="w-[3px] rounded-full bg-current"
                        animate={isPlaying ? {
                            height: ['4px', `${10 + Math.random() * 6}px`, '4px'],
                        } : { height: '4px' }}
                        transition={isPlaying ? {
                            duration: 0.4 + i * 0.1,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: i * 0.08,
                        } : { duration: 0.3 }}
                    />
                ))}
            </div>
        </motion.button>
    )
}
