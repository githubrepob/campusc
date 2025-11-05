import { Opportunity } from "../models/opportunity.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { ApiError } from "../utils/ApiError.js";

export const listOpportunities = asyncHandler(async (req,res)=>{
  const { q, type } = req.query;
  const filter = {};
  if(q) filter.$or = [{ title: new RegExp(q,"i") },{ company: new RegExp(q,"i") },{ skills: q }];
  if(type) filter.type = type;
  const list = await Opportunity.find(filter).sort({ createdAt: -1 });
  res.json(new ApiResponse(200, list, "Opportunities"));
});

export const createOpportunity = asyncHandler(async (req,res)=>{
  const { title, company, type="micro-internship", applyLink, skills=[], deadline } = req.body;
  if(!title || !company || !applyLink) throw new ApiError(400,"title, company, applyLink required");
  const opp = await Opportunity.create({ title, company, type, applyLink, skills, deadline, postedBy: req.user._id });
  res.status(201).json(new ApiResponse(201, opp, "Opportunity posted"));
});
