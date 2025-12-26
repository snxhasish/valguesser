"use client";

declare global {
    interface Window {
        YT: typeof YT
        onYouTubeIframeAPIReady: () => void
    }
}

import RankSelector from "@/components/rank-selector";
import { Button } from "@/components/ui/button";
import { getYouTubeId } from "@/lib/helper";
import { Clip } from "@/types/clip";
import { useEffect, useRef, useState } from "react";
import { MdFullscreen, MdPause, MdPlayArrow, MdVolumeOff, MdVolumeUp } from "react-icons/md";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { Pagination, Mousewheel } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";


export default function Feed({ clips }: { clips: Clip[] }) {
    const playersRef = useRef<Record<number, YT.Player>>({});
    const [ytReady, setYtReady] = useState(false);

    const [selectedRank, setSelectedRank] = useState({ id: "iron", tier: 1 });
    const [Clips, setClips] = useState<Clip[]>([]);
    const [active, setActive] = useState<number>(0);
    const [muted, setMuted] = useState(true);
    const [playing, setPlaying] = useState(true);

    useEffect(() => {
        setClips(clips);
    }, [clips]);

    useEffect(() => {
        if (window.YT?.Player) {
            setYtReady(true);
            return;
        }

        window.onYouTubeIframeAPIReady = () => {
            setYtReady(true);
        }

        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        script.async = true;
        document.body.appendChild(script);
    }, []);

    useEffect(() => {
        if (!ytReady) return;

        clips.forEach((_, i) => {
            if (playersRef.current[i]) return;

            playersRef.current[i] = new YT.Player(`yt-player-${i}`, {
                playerVars: {
                    playsinline: 1,
                    controls: 0,
                    rel: 0,
                    modestbranding: 1,
                },
                events: {
                    onReady: (e) => {
                        e.target.mute();
                        if (i === active) {
                            playersRef.current[i].playVideo();
                        }
                    },
                    onStateChange: (e) => {
                        if (e.data === YT.PlayerState.ENDED) {
                            e.target.seekTo(0, true);
                            e.target.playVideo();
                        }
                    },
                },
            });
        });
    }, [ytReady, clips, active]);


    const handleSlideChange = (swiper: SwiperType) => {
        Object.entries(playersRef.current).forEach(([idx, player]) => {
            if (!player?.playVideo) return;

            if (+idx === swiper.activeIndex) {
                player.playVideo();
                setPlaying(true);

                if (!muted) {
                    player.unMute();
                    setMuted(false);
                }
            } else {
                player.pauseVideo();
            }
        });

        setActive(swiper.activeIndex);
    }

    const toggleMute = () => {
        const player = playersRef.current[active];
        if (!player) return;

        if (player.isMuted()) {
            player.unMute();
            setMuted(false);
        } else {
            player.mute();
            setMuted(true);
        }
    }

    const togglePlay = () => {
        const player = playersRef.current[active];
        if (!player) return;

        const state = player.getPlayerState();

        if (state === YT.PlayerState.PLAYING) {
            player.pauseVideo();
            setPlaying(false);
        } else {
            player.playVideo();
            setPlaying(true);
        }
    }

    const goFullscreen = () => {
        const iframe = document.getElementById(
            `yt-player-${active}`
        ) as HTMLIFrameElement;

        iframe?.requestFullscreen();
    }

    return (
        <div className="w-full h-full flex justify-center items-center gap-10">
            <div className="relative w-fit h-full flex flex-col gap-2 justify-center items-center aspect-9/16 select-none">
                <Swiper
                    className="h-full w-full"
                    direction="vertical"
                    slidesPerView={1}
                    modules={[Pagination, Mousewheel]}
                    pagination={{
                        clickable: true,
                    }}
                    mousewheel={{
                        forceToAxis: true,
                        sensitivity: 1,
                        releaseOnEdges: false,
                        thresholdDelta: 10,
                    }}
                    onSlideChange={handleSlideChange}
                >
                    {clips.map((clip, i) => (
                        <SwiperSlide key={i}>

                            <div className="w-full h-full overflow-hidden rounded-xl bg-transparent">
                                <iframe
                                    id={`yt-player-${i}`}
                                    className="h-full w-full border-0 pointer-events-none group-hover:pointer-events-auto"
                                    src={`https://www.youtube.com/embed/${getYouTubeId(clip.video.url)}?enablejsapi=1&playsinline=1&controls=0&rel=0&modestbranding=1`}
                                    allow="autoplay; encrypted-media; fullscreen"
                                    referrerPolicy="strict-origin-when-cross-origin"
                                    allowFullScreen
                                />
                            </div>

                            <div className="absolute bottom-2 w-full flex gap-2 justify-start items-start px-4 py-2">
                                <Button onClick={togglePlay} variant="outline" size="icon-sm" className="rounded-full">
                                    {playing ? <MdPause /> : <MdPlayArrow />}
                                </Button>
                                <Button onClick={toggleMute} variant="outline" size="icon-sm" className="rounded-full">
                                    {muted ? <MdVolumeOff /> : <MdVolumeUp />}
                                </Button>
                                <Button onClick={goFullscreen} variant="outline" size="icon-sm" className="rounded-full">
                                    <MdFullscreen />
                                </Button>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            <div className="flex flex-col gap-4 justify-center items-center bg-card text-card-foreground shadow-card shadow-lg border p-4 rounded-2xl">
                <RankSelector
                    selectedRank={selectedRank}
                    setSelectedRank={setSelectedRank}
                />

                <Button variant="secondary" className="w-full rounded-full text-base font-medium">
                    Submit Guess
                </Button>
            </div>
        </div>
    );
}
