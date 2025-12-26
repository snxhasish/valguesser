import express from "express";
import clipRoutes from "./clip";

const router = express.Router();

router.use("/clip", clipRoutes);

export default router;