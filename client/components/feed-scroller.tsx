"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Lenis from "lenis";

type Reel = {
    id: string
    src: string
}

const WINDOW = 2;

export default function ReelsScroller({ reels }: { reels: Reel[] }) {
    const containerRef = useRef<HTMLDivElement>(null)
    const [active, setActive] = useState(0)

    /* lenis */
    useEffect(() => {
        if (!containerRef.current) return

        const lenis = new Lenis({
            wrapper: containerRef.current,
            content: containerRef.current,
            orientation: "vertical",
            smoothWheel: true,
            // smoothTouch: false,
            lerp: 0.1,
        })

        let rafId: number
        const raf = (time: number) => {
            lenis.raf(time)
            rafId = requestAnimationFrame(raf)
        }
        rafId = requestAnimationFrame(raf)

        return () => {
            cancelAnimationFrame(rafId)
            lenis.destroy()
        }
    }, [])

    /* desktop wheel snap */
    const onWheel = useCallback(
        (e: React.WheelEvent) => {
            e.preventDefault()

            const next =
                e.deltaY > 0
                    ? Math.min(active + 1, reels.length - 1)
                    : Math.max(active - 1, 0)

            if (next === active) return

            setActive(next)
            containerRef.current?.scrollTo({
                top: next * window.innerHeight,
                behavior: "smooth",
            })
        },
        [active, reels.length]
    )

    /* autoplay logic */
    useEffect(() => {
        const videos = document.querySelectorAll("video")

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const video = entry.target as HTMLVideoElement
                    if (entry.isIntersecting) {
                        video.play().catch(() => { })
                    } else {
                        video.pause()
                    }
                })
            },
            { threshold: 0.75 }
        )

        videos.forEach((v) => observer.observe(v))
        return () => observer.disconnect()
    }, [active])

    /* windowing */
    const start = Math.max(0, active - WINDOW)
    const end = Math.min(reels.length, active + WINDOW + 1)

    return (
        <div
            ref={containerRef}
            onWheel={onWheel}
            className="
        reels-scroll
        h-screen w-full
        overflow-y-scroll
        scrollbar-none
        bg-black
      "
        >
            {reels.slice(start, end).map((reel, i) => {
                const index = start + i

                return (
                    <div
                        key={reel.id}
                        className="h-screen w-full snap-start relative"
                        style={{ transform: `translateY(${index * 100}vh)` }}
                    >
                        <video
                            src={reel.src}
                            className="h-full w-full object-cover"
                            muted
                            loop
                            playsInline
                            preload="metadata"
                        />
                    </div>
                )
            })}
        </div>
    )
}
