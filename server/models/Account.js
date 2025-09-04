import mongoose from "mongoose";
const AccountSchema = new mongoose.Schema({
  accountNo: { type: String, required: true, match: /^\d+$/ },
  branch: { type: String, required: true, trim: true },
  holder: { type: String, required: true, trim: true, match: /^[A-Za-z ]+$/ },
  mobile: { type: String, required: true, match: /^\d{10}$/ }
}, { timestamps: true });
export default mongoose.model("Account", AccountSchema);
