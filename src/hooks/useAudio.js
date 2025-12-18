import { useCallback } from 'react'

export const useAudio = () => {
    const playHover = useCallback(() => {
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext
            if (!AudioContext) return

            const ctx = new AudioContext()
            const osc = ctx.createOscillator()
            const gain = ctx.createGain()

            osc.connect(gain)
            gain.connect(ctx.destination)

            // Subtle high-pitch "pop"
            osc.type = 'sine'
            osc.frequency.setValueAtTime(800, ctx.currentTime)
            osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.05)

            gain.gain.setValueAtTime(0.02, ctx.currentTime) // Very quiet
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05)

            osc.start(ctx.currentTime)
            osc.stop(ctx.currentTime + 0.05)
        } catch (e) {
            // Ignore audio errors
        }
    }, [])

    return { playHover }
}
