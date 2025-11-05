import { Event } from "../models/event.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { ApiError } from "../utils/ApiError.js";

export const listEvents = asyncHandler(async (_req,res)=>{
  const events = await Event.find().sort({ startsAt: 1 });
  res.json(new ApiResponse(200, events, "Events"));
});

export const createEvent = asyncHandler(async (req,res)=>{
  const { title, startsAt, endsAt, category="other" } = req.body;
  if(!title || !startsAt) throw new ApiError(400,"title and startsAt required");
  const ev = await Event.create({ title, startsAt, endsAt, category, createdBy: req.user._id });
  res.status(201).json(new ApiResponse(201, ev, "Event created"));
});
