import { Router } from "express";
import Supplier from "../models/Supplier.js";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    const docs = await Supplier.find().sort({ srNo: 1 });
    res.json(docs);
  } catch (e) {
    res.status(500).json({ error: "Failed to fetch suppliers" });
  }
});

router.post("/", async (req, res) => {
  try {
    const doc = await Supplier.create(req.body);
    res.status(201).json(doc);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

export default router;
