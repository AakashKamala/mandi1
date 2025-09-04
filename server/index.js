import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import { stringify } from "csv-stringify/sync";
import Entry from "./models/Entry.js";
import entriesRouter from "./routes/entries.js";
import suppliersRouter from "./routes/suppliers.js";
import accountsRouter from "./routes/accounts.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json({ limit: "2mb" }));

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/mandi_bank";
const PORT = process.env.PORT || 4000;

mongoose.connect(MONGO_URI).then(() => {
  console.log("MongoDB connected");
}).catch((e) => {
  console.error("MongoDB connection error", e);
  process.exit(1);
});

app.use("/api/entries", entriesRouter);
app.use("/api/suppliers", suppliersRouter);
app.use("/api/accounts", accountsRouter);

// CSV export of all entries
app.get("/api/export/csv", async (req, res) => {
  try {
    const rows = await Entry.find().lean();
    const data = rows.map((r) => ({
      date: r.date,
      chequeNo: r.chequeNo,
      source: r.source,
      srNo: r.srNo,
      code: r.code,
      supplierName: r.supplierName,
      accountNo: r.accountNo,
      holder: r.holder,
      ifsc: r.ifsc,
      branch: r.branch,
      bikriNo: r.bikriNo,
      mobile: r.mobile,
      amount: r.amount,
      debitAccountNo14: r.debitAccountNo14,
      beneficiaryAccountNo: r.beneficiaryAccountNo,
      beneficiaryName: r.beneficiaryName,
      accountType: r.accountType,
      bankName: r.bankName
    }));
    const csv = stringify([
      ["date","chequeNo","source","srNo","code","supplierName","accountNo","holder","ifsc","branch","bikriNo","mobile","amount","debitAccountNo14","beneficiaryAccountNo","beneficiaryName","accountType","bankName"],
      ...data.map((o) => Object.values(o))
    ]);
    res.setHeader("Content-Type", "text/csv");
    res.setHeader("Content-Disposition", "attachment; filename=entries.csv");
    res.send(csv);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Failed to export CSV" });
  }
});

app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
