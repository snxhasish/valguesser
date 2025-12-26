import RankSelector from "@/components/rank-selector";
import { Button } from "@/components/ui/button";
import { getYouTubeId } from "@/lib/helper";
import { Clip } from "@/types/clip";
import { MdFullscreen, MdVolumeOff } from "react-icons/md";

export default function Feed({ clips }: { clips: Clip[] }) {
    const clip = clips[0];
    const id = getYouTubeId(clip.video.url);

    if (!id) return null;

    return (
        <div className="w-full h-full flex justify-center items-center gap-10">
            <div className="relative w-fit h-full flex flex-col gap-2 justify-center items-center aspect-9/16 select-none">
                <div className="w-full h-full overflow-hidden rounded-xl bg-transparent">
                    <iframe
                        className="h-full w-full border-0"
                        src={`https://www.youtube.com/embed/${id}?autoplay=1&mute=0&controls=0&rel=0&modestbranding=1&playsinline=1`}
                        allow="autoplay; encrypted-media; fullscreen"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                    />
                </div>

                <div className="absolute bottom-2 w-full flex gap-2 justify-start items-start px-4 py-2">
                    {/* <Button variant="outline" size="icon-lg" className="rounded-full"></Button> */}
                    <Button variant="outline" size="icon-sm" className="rounded-full">
                        <MdVolumeOff />
                    </Button>
                    <Button variant="outline" size="icon-sm" className="rounded-full">
                        <MdFullscreen />
                    </Button>
                </div>
            </div>

            <div className="flex flex-col gap-4 justify-center items-center bg-card text-card-foreground shadow-card shadow-lg border p-4 rounded-2xl">
                <RankSelector />

                <Button variant="secondary" className="w-full rounded-full text-base font-medium">
                    Submit Guess
                </Button>
            </div>
        </div>
    );
}
