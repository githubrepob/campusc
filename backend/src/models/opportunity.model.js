import mongoose from "mongoose";
const opportunitySchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, required: true },
  type: { type: String, enum: ["micro-internship","internship","full-time","referral"], default: "micro-internship" },
  applyLink: { type: String, required: true },
  skills: [{ type: String }],
  postedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  deadline: { type: Date },
}, { timestamps: true });
export const Opportunity = mongoose.model("Opportunity", opportunitySchema);
