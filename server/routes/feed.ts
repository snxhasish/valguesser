import express from "express";
import Clips from "../db/models/clip";

const router = express.Router();

// GET /clip
router.get("/", async (req, res) => {
    // Clips.create({
    //     id: `${Date.now()}`,
    //     video: {
    //         source: "youtube",
    //         url: "https://youtu.be/wHV1dAtioVs"
    //     },
    //     rank: "diamond",
    //     rank_tier: 1,
    //     reward: 10
    // });

    const clips = await Clips.aggregate([
        { $sample: { size: 10 } }
    ]);

    console.log(clips);

    res.status(200).json({ clips });
});

export default router;