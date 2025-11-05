import mongoose from "mongoose";
const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  startsAt: { type: Date, required: true },
  endsAt: { type: Date },
  category: { type: String, enum: ["hackathon","workshop","exam","other"], default: "other" },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
}, { timestamps: true });
export const Event = mongoose.model("Event", eventSchema);
