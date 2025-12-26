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

    const [clip] = await Clips.aggregate([
        { $sample: { size: 1 } }
    ]);

    console.log(clip);

    res.status(200).json({ clip });
});

export default router;