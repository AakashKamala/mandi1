import mongoose from "mongoose";
const SupplierSchema = new mongoose.Schema({
  srNo: { type: Number, required: true },
  name: { type: String, required: true, trim: true },
  amount: { type: Number, required: true, min: 0 }
}, { timestamps: true });
export default mongoose.model("Supplier", SupplierSchema);
