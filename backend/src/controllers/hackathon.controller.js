import { Hackathon } from "../models/hackathon.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { ApiError } from "../utils/ApiError.js";

export const listHacks = asyncHandler(async (_req,res)=>{
  const hacks = await Hackathon.find().sort({ createdAt: -1 });
  res.json(new ApiResponse(200, hacks, "Hackathons"));
});

export const createHack = asyncHandler(async (req,res)=>{
  const { title, description="", date, skills=[], demoLink="", githubLink="", blogLink="", teamWanted=[] } = req.body;
  if(!title || !date) throw new ApiError(400,"title and date required");
  const hack = await Hackathon.create({ title, description, date, skills, demoLink, githubLink, blogLink, teamWanted, owner: req.user._id });
  res.status(201).json(new ApiResponse(201, hack, "Hackathon idea posted"));
});
