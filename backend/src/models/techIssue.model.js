import mongoose from "mongoose";
const techIssueSchema = new mongoose.Schema({
  title: { type: String, required: true },
  details: { type: String, required: true },
  author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  status: { type: String, enum: ["open","solved"], default: "open" },
  answers: [{
    author: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    content: String,
    createdAt: { type: Date, default: Date.now }
  }],
}, { timestamps: true });
export const TechIssue = mongoose.model("TechIssue", techIssueSchema);
