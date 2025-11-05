import { CommunityPost } from "../models/communityPost.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { ApiError } from "../utils/ApiError.js";

export const listPosts = asyncHandler(async (req,res)=>{
  const { q } = req.query;
  const filter = q ? { $or:[{ title: new RegExp(q,"i") },{ content: new RegExp(q,"i")}]} : {};
  const posts = await CommunityPost.find(filter).sort({ upvotes: -1, createdAt: -1 });
  res.json(new ApiResponse(200, posts, "Posts"));
});

export const createPost = asyncHandler(async (req,res)=>{
  const { title, content, tags=[] } = req.body;
  if(!title || !content) throw new ApiError(400,"title and content required");
  const post = await CommunityPost.create({ title, content, tags, author: req.user._id });
  res.status(201).json(new ApiResponse(201, post, "Post created"));
});

export const upvotePost = asyncHandler(async (req,res)=>{
  const post = await CommunityPost.findByIdAndUpdate(req.params.id, { $inc:{ upvotes:1 } }, { new:true });
  if(!post) throw new ApiError(404,"Post not found");
  res.json(new ApiResponse(200, post, "Upvoted"));
});
