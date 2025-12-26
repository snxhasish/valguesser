import { Schema, model } from "mongoose";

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

const clipVideoSchema = new Schema<ClipVideo>({
    source: { type: String, required: true },
    url: { type: String, requried: true }
});

const clipSchema = new Schema<Clip>({
    id: { type: String, required: true },
    video: { type: clipVideoSchema, required: true },
    rank: { type: String, requried: true },
    rank_tier: { type: Number, required: true },
    hint: { type: String, required: false },
    reward: { type: Number, required: true },
    credits: { type: String, required: false }
});

const Clips = model<Clip>("clips", clipSchema);

export default Clips;