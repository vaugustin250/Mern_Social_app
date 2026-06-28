import User from "../models/User.js";

export default async function admin(req, res, next) {
  const u = await User.findById(req.userId);
  if (!u || u.role !== "admin") return res.status(403).json({ message: "Not admin" });
  next();
}
