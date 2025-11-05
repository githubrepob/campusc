import { TechIssue } from "../models/techIssue.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { ApiError } from "../utils/ApiError.js";

export const listIssues = asyncHandler(async (_req,res)=>{
  const issues = await TechIssue.find().sort({ createdAt: -1 });
  res.json(new ApiResponse(200, issues, "Issues"));
});

export const createIssue = asyncHandler(async (req,res)=>{
  const { title, details } = req.body;
  if(!title || !details) throw new ApiError(400,"title and details required");
  const issue = await TechIssue.create({ title, details, author: req.user._id });
  res.status(201).json(new ApiResponse(201, issue, "Issue created"));
});

export const answerIssue = asyncHandler(async (req,res)=>{
  const { content } = req.body;
  const issue = await TechIssue.findByIdAndUpdate(req.params.id, { $push: { answers: { author: req.user._id, content } } }, { new:true });
  if(!issue) throw new ApiError(404,"Issue not found");
  res.json(new ApiResponse(200, issue, "Answered"));
});
