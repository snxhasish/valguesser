export interface Clip {
    id: string
    video: ClipVideo
    rank: "iron" | "bronze" | "silver" | "gold" | "platinum" | "diamond" | "ascendant" | "immortal"
    rank_tier: 1 | 2 | 3
    hint?: string
    reward: number
    credits?: string
}

export interface ClipVideo {
    source: "youtube" | "medal"
    url: string
}