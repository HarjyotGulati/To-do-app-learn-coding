import jwt from 'jsonwebtoken';
import User from '../model/user.model.js';

export const authenticate = async (req, res, next) => {
  const token = req.cookies.jwt;

  if (!token) {
    return res.status(401).json({ message: "Unauthorized - No token provided" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

    const user = await User.findById(decoded.userId).select("-password");
    if (!user) {
      return res.status(401).json({ message: "Unauthorized - User not found" });
    }

    req.user = user; // attach user to request
    console.log("Decoded token:", decoded);
    next();
  } catch (err) {
    console.error("JWT Error:", err.message);
    return res.status(401).json({
      message: "Unauthorized - " + err.message,
    });
  }
};
