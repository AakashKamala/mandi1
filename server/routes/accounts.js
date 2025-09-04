import { Router } from "express";
import Account from "../models/Account.js";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    const docs = await Account.find().sort({ accountNo: 1 });
    res.json(docs);
  } catch (e) {
    res.status(500).json({ error: "Failed to fetch accounts" });
  }
});

router.post("/", async (req, res) => {
  try {
    const doc = await Account.create(req.body);
    res.status(201).json(doc);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

export default router;
