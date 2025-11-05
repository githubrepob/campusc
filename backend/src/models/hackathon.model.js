import mongoose from "mongoose";
const hackathonSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: "" },
  date: { type: Date, required: true },
  skills: [{ type: String }],
  demoLink: { type: String, default: "" },
  githubLink: { type: String, default: "" },
  blogLink: { type: String, default: "" },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  teamWanted: [{ type: String }],
}, { timestamps: true });
export const Hackathon = mongoose.model("Hackathon", hackathonSchema);
