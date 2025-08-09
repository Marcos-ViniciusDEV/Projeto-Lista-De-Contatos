import express from "express";

const router = express.Router();

router.get("/ping", (req, res) => {
  res.json({ pong: true });

  console.log("ping");
});

export default router;
