export const HOST = "http://localhost:8000";

// ================== API ROUTES ================== //
export const USER_ROUTES = "api/v1/users";
export const CURRENT_USER_ROUTES = `${USER_ROUTES}/current-user`;
export const REFRESH_TOKEN_ROUTE = `${USER_ROUTES}/refresh-token`;

export const REGISTER_ROUTE = `${USER_ROUTES}/register`;
export const LOGIN_ROUTE = `${USER_ROUTES}/login`;
export const LOGOUT_ROUTE = `${USER_ROUTES}/logout`;

// POSTS
export const POST_ROUTE = "api/v1/posts";
export const GET_ALL_POSTS = `${POST_ROUTE}`;
export const GET_ALL_POSTS_BY_USER = `${POST_ROUTE}/user/`;
export const CREATE_POST_ROUTE = `${POST_ROUTE}`;

// COMMENTS
export const COMMENT_ROUTE = "api/v1/comments/";

// LIKES
export const LIKE_ROUTE = "api/v1/likes/toggle/p/";

// FOLLOWERS
export const GET_USER_FOLLOWERS = "api/v1/followers/u/";

// ================== NAVIGATION LINKS ================== //
export const navLinks = [
  { name: "Home", path: "/dashboard" },
  { name: "Communities", path: "/communities" },
  { name: "Hackathons", path: "/hackathons" },
  { name: "Opportunities", path: "/opportunities" },
  { name: "Study", path: "/study" },
  { name: "Events", path: "/events" },
  { name: "Games", path: "/games" },
  { name: "Tech Help", path: "/tech-help" },
  { name: "Forum", path: "/forum" },
];
