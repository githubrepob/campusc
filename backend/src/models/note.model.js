import mongoose from "mongoose";
const noteSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  category: { type: String, enum: ["academic","placement"], default: "academic" },
  subject: { type: String, required: true, trim: true },
  pages: { type: Number, default: 1 },
  fileUrl: { type: String, required: true },
  uploader: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  upvotes: { type: Number, default: 0 },
  tags: [{ type: String, trim: true }],
}, { timestamps: true });
export const Note = mongoose.model("Note", noteSchema);
