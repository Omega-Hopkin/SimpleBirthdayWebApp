import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ClayCard } from '@/components/UI/ClayCard'
import StoryProgress from '@/components/stories/StoryProgress'
import { X } from 'lucide-react' 

// Replace s1–s5 with your own photos (9:16 works best)
import s1 from '@/assets/images/s1.webp'
import s2 from '@/assets/images/s2.webp'
import s3 from '@/assets/images/s3.webp'
import s4 from '@/assets/images/s4.webp'
import s5 from '@/assets/images/s5.webp'
import { Button } from "@/components/UI/Button"

const stories = [s1, s2, s3, s4, s5];
const DURATION = 5000; 

function Stories() {
    const [index, setIndex] = useState(0)
    const [progress, setProgress] = useState(0)
    const [isPaused, setIsPaused] = useState(false)
    const navigate = useNavigate()

    // const startTimeRef = useRef(Date.now())
    // const elapsedBeforePauseRef = useRef(0)
    // const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

    //timer & sync progress bar 
    useEffect(() => {
        if (isPaused) return
        const timer = setInterval(() => {
        setProgress((p) => {
            if (p >= 100) {
            setIndex((i) => (i + 1) % stories.length)
            return 0
            }
            return p + 2 // 100/50 ticks × 100ms = 5s duration 
        })
        }, 100)
        return () => clearInterval(timer)
    }, [index, isPaused])

    // Précharge les 3 premières images
    useEffect(() => {
    const imagesToPreload = [
        '/stories/photo1.webp',
        '/stories/photo2.webp',
        '/stories/photo3.webp'
    ]
    
    imagesToPreload.forEach(src => {
        const img = new Image()
        img.src = src
        img.loading = 'eager'
    })
    }, [])

    useEffect(() => {
        setProgress(0)
    }, [index])

    useEffect(() => {
        if (isPaused) return

        const startTime = Date.now()
        const timer = setInterval(() => {
            const elapsed = Date.now() - startTime
            const prog = Math.min((elapsed / DURATION) * 100, 100)
            
            setProgress(prog)
            
            if (prog >= 100) {
            clearInterval(timer)
            setIndex(i => (i + 1) % stories.length)
            }
        }, 50)

        return () => clearInterval(timer)
    }, [index, isPaused])

    const goTo = useCallback((newIndex: number) => {
        setIndex(newIndex)
        setProgress(0)
    }, [])

    const next = useCallback(() => goTo((index + 1) % stories.length), [index, goTo])
    const prev = useCallback(() => goTo((index - 1 + stories.length) % stories.length), [index, goTo])

    return (
        <main className="min-h-[100dvh] flex items-center justify-center px-4 pb-24 md:pb-28 bg-[#f5f1f0]">
            <ClayCard className="w-full max-w-[360px] md:max-w-[400px] p-0 overflow-hidden rounded-[24px] shadow-clay">
                {/* progression bar (overlay top) */}
                <div className="absolute top-4 left-5 right-5 flex gap-1.5 mx-2 z-20">
                    {stories.map((_, i) => (
                        <StoryProgress 
                        key={i} 
                        index={i} 
                        currentIndex={index} 
                        progress={progress} 
                        />
                    ))}
                </div>

                {/* zone image + framer motion transitions */}
                <div className="relative aspect-[9/16] w-full bg-gray-100">
                <AnimatePresence mode="wait">
                    <motion.img
                        key={index}
                        src={stories[index]}
                        alt={`Slide ${index + 1}`}
                        className="absolute inset-0 w-full h-full object-cover"
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.35, ease: 'easeOut' }}
                        loading={index === 0 ? 'eager' : 'lazy'}
                    />
                </AnimatePresence>

                {/* tap zone (30% left / centre 40% / 30% right) */}
                <div
                    className="absolute inset-0 flex z-10 select-none"
                    onMouseDown={() => setIsPaused(true)}
                    onMouseUp={() => setIsPaused(false)}
                    onTouchStart={() => setIsPaused(true)}
                    onTouchEnd={() => setIsPaused(false)}
                >
                    <div className="w-[30%] h-full cursor-w-resize" onClick={prev} aria-label="Précédent" />
                    <div className="w-[40%] h-full" />
                    <div className="w-[30%] h-full cursor-e-resize" onClick={next} aria-label="Suivant" />
                </div>
                </div>

                <Button
                    onClick={() => navigate('/')}
                    variant="white"
                    className="absolute top-9 right-6 z-20 p-2 rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/30 transition"
                    aria-label="Fermer les stories"
                >
                    <X className="w-5 h-5" />
                </Button>
            </ClayCard>
        </main>
    )
}

export default Stories;