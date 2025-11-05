import { Note } from "../models/note.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { ApiError } from "../utils/ApiError.js";

export const listNotes = asyncHandler(async (req,res)=>{
  const { q, cat } = req.query;
  const filter = {};
  if(q) filter.$or = [{ title: new RegExp(q,"i") }, { subject: new RegExp(q,"i") }, { tags: q }];
  if(cat) filter.category = cat;
  const notes = await Note.find(filter).sort({ upvotes: -1, createdAt: -1 });
  res.json(new ApiResponse(200, notes, "Notes"));
});

export const createNote = asyncHandler(async (req,res)=>{
  const { title, subject, category, pages=1, fileUrl, tags=[] } = req.body;
  if(!title || !subject || !fileUrl) throw new ApiError(400,"title, subject, fileUrl required");
  const note = await Note.create({ title, subject, category, pages, fileUrl, tags, uploader: req.user._id });
  res.status(201).json(new ApiResponse(201, note, "Note created"));
});

export const upvoteNote = asyncHandler(async (req,res)=>{
  const note = await Note.findByIdAndUpdate(req.params.id, { $inc:{ upvotes:1 } }, { new:true });
  if(!note) throw new ApiError(404,"Note not found");
  res.json(new ApiResponse(200, note, "Upvoted"));
});
