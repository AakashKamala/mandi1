import mongoose from "mongoose";

const ifscRegex = /^[A-Z]{4}0[A-Z0-9]{6}$/;
const dateRegex = /^\d{2}\/\d{2}\/\d{4}$/;
const sixDigitRegex = /^\d{6}$/;
const digitsOnly = /^\d+$/;
const mobileRegex = /^\d{10}$/;
const sr4DigitRegex = /^\d{4}$/;
const debit14Regex = /^\d{14}$/;
const alphaOnly = /^[A-Za-z ]+$/;

const EntrySchema = new mongoose.Schema({
  date: { type: String, required: true, match: dateRegex },
  chequeNo: { type: String, required: true, match: sixDigitRegex },
  source: { type: String, required: true, trim: true },
  srNo: { type: String, required: true, match: sr4DigitRegex }, // 4-digit, padded
  code: { type: String, required: true, trim: true },
  supplierName: { type: String, required: true, trim: true },
  accountNo: { type: String, required: true, match: digitsOnly },
  holder: { type: String, required: true, match: alphaOnly },
  ifsc: { type: String, required: true, uppercase: true, match: ifscRegex },
  branch: { type: String, required: true, trim: true },
  bikriNo: { type: String, required: false, trim: true },
  mobile: { type: String, required: false, match: mobileRegex },
  amount: { type: Number, required: true, min: 0 },
  debitAccountNo14: { type: String, required: false, match: debit14Regex },
  beneficiaryAccountNo: { type: String, required: false, match: /^\d{6,18}$/ },
  beneficiaryName: { type: String, required: false, trim: true },
  accountType: { type: String, enum: ["SB","CA"], required: false },
  bankName: { type: String, required: false, trim: true }
}, { timestamps: true });

export default mongoose.model("Entry", EntrySchema);
