import express from "express";
import feedRoutes from "./feed";

const router = express.Router();

router.use("/feed", feedRoutes);

export default router;