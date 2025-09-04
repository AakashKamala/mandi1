import { Router } from "express";
import Entry from "../models/Entry.js";

const router = Router();

// Auto next SR (server-side helper)
async function nextSr() {
  const last = await Entry.findOne().sort({ createdAt: -1 }).lean();
  const lastNum = last?.srNo ? parseInt(last.srNo, 10) : 0;
  const next = (lastNum + 1).toString().padStart(4, "0");
  return next;
}

router.post("/", async (req, res) => {
  try {
    // if srNo not provided, auto-generate
    if (!req.body.srNo) {
      req.body.srNo = await nextSr();
    }
    const entry = await Entry.create(req.body);
    res.status(201).json(entry);
  } catch (e) {
    console.error(e);
    res.status(400).json({ error: e.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const entries = await Entry.find().sort({ createdAt: -1 });
    res.json(entries);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to fetch" });
  }
});

export default router;
